import db from "@packages/database/db";
import createV1App from "../createApp";
import { organisationCreateSchema, organisationCreateWithIdSchema, organisationQueryRelations, organisationUpdateSchema, OrganisationWithDetails } from "../../requests/organisation";
import { zValidator } from "@hono/zod-validator";
import { selectById } from "../../requests/general";
import { organisationBrandings, organisationDetails, organisationMetrics, organisationProfiles, organisations, organisationSocials, seats } from "@packages/database/schemas";
import { eq } from "drizzle-orm";

export const organisationRoute = createV1App()
.get('/', zValidator('query', organisationQueryRelations), async (c) => {
    const query = c.req.valid("query");
    //profile', 'details', 'branding', 'socials', 'metrics
    const result = await db.query.organisations.findMany({
        limit: query.limit,
        offset: query.offset,
        with:{
            profile: query.insert.includes('profile') || undefined,
            details: query.insert.includes('details') || undefined,
            branding: query.insert.includes('branding') || undefined,
            socials: query.insert.includes('socials') || undefined,
            metrics: query.insert.includes('metrics') || undefined,
        }
    })
    if (result) {
        return c.json(result, 200);
    } else {
        return c.json([], 200);
    }
}).get('/:id', zValidator('param', selectById), zValidator('query', organisationQueryRelations.omit({ limit: true, offset: true }) ) , async (c) => {
    const param = c.req.valid('param')
    const query = c.req.valid('query')
    // Find first user with id
    const result = await db.query.organisations.findFirst({
        with: {
            profile: query.insert.includes('profile') || undefined,
            details: query.insert.includes('details') || undefined,
            branding: query.insert.includes('branding') || undefined,
            socials: query.insert.includes('socials') || undefined,
            metrics: query.insert.includes('metrics') || undefined,
        },
        where: ( fields, operator ) => {
            return operator.eq(fields.id, param.id)
        }
    })
    if (result) {
        return c.json(result, 200);
    } else {
        return c.json({}, 200);
    }
}).post("/", zValidator('json', organisationCreateWithIdSchema),  async (c) => {
    const json = c.req.valid('json')
    console.log('__in-post')
    // - Check if user exists
    const user = await db.query.users.findFirst({
        where: ( fields, operator ) => {
            return operator.eq(fields.id, json.user_id)
        }
    })

    if(!user) {
        console.log('__in-post-user-not-found', json.user_id)
        return c.json({ error: 'User not found' }, 401);
    }

    // - Start transaction
    const result = await db.transaction(async (tsx) => {
        // Create organisation
        // ONE-TO-ONE tables
        // PROFILE
        const [insertedOrganisationProfiles] = await tsx.insert(organisationProfiles).values({
            name: json.name,
            handle: json.handle,
        }).returning()
        if(!insertedOrganisationProfiles) {
            tsx.rollback()
            return null
        }
        // DETAILS
        const [insertedOrganisationDetails] = await tsx.insert(organisationDetails).values({
            image_url: json.image_url,
            description: json.description,
        }).returning()
        if(!insertedOrganisationDetails) {
            tsx.rollback()
            return null
        }
        // BRANDING
        const [insertedOrganisationBrandings] = await tsx.insert(organisationBrandings).values({
            logo_url: json.logo_url,
            color: json.color,
        }).returning()
        if(!insertedOrganisationBrandings) {
            tsx.rollback()
            return null
        }
        // SOCIALS
        const [insertedOrganisationSocials] = await tsx.insert(organisationSocials).values({
            phone: json.phone,
            email: json.email,
            linkedin: json.linkedin,
        }).returning()
        if(!insertedOrganisationSocials) {
            tsx.rollback()
            return null
        }

        // - Insert organisation
        if( user && insertedOrganisationProfiles && insertedOrganisationDetails && insertedOrganisationBrandings && insertedOrganisationSocials ) {
            const [insertedOrganisation] = await tsx.insert(organisations).values({
                profile_id: insertedOrganisationProfiles.id,
                detail_id: insertedOrganisationDetails.id,
                social_id: insertedOrganisationSocials.id,
                branding_id: insertedOrganisationBrandings.id,
            }).returning()
            if(!insertedOrganisation) {
                tsx.rollback()
                return null
            }
            // Create a seat with user + organisation
            const [insertedSeat] = await tsx.insert(seats).values({
                user_id: user.id,
                organisation_id: insertedOrganisation.id,
            }).returning()
            if(!insertedSeat) {
                tsx.rollback()
                return null
            }

            if(insertedOrganisation){
                // Return organisation with details
                return{...insertedOrganisation, organisation_details: insertedOrganisationDetails} as OrganisationWithDetails
            }else{
                return null
            }
        }
    })

    if(result) {
        return c.json(result, 200);
    } else {
        return c.json(null, 401);
    }
})
.put("/:id", zValidator('param', selectById), zValidator('json', organisationUpdateSchema), async (c) => {
    const { id } = c.req.valid('param')
    const json = c.req.valid('json')
    console.log(id, '_id-update')
    const result = await db.transaction(async (tsx) => {
        let isProfileUpdated, isDetailsUpdated, isBrandingUpdated, isSocialsUpdated, isMetricsUpdated = false
        if(json.profile){
            const [updatedProfile] = await tsx.update(organisationProfiles).set({...json.profile}).where(eq( organisationProfiles.id, id )).returning()
            isProfileUpdated = true
        }
        if(json.details){
            const [updatedDetails] = await tsx.update(organisationDetails).set({...json.details}).where(eq( organisationDetails.id, id )).returning()
            isDetailsUpdated = true
        }
        if(json.branding){
            const [updatedBranding] = await tsx.update(organisationBrandings).set({...json.branding}).where(eq( organisationBrandings.id, id )).returning()
            isBrandingUpdated = true
        }
        if(json.socials){
            const [updatedSocials] = await tsx.update(organisationSocials).set({...json.socials}).where(eq( organisationSocials.id, id )).returning()
            isSocialsUpdated = true
        }
        
        /*
            if(json.metrics){
                const [updatedMetrics] = await tsx.update(organisationMetrics).set({...json.metrics}).where(eq( organisationMetrics.id, id )).returning()
                isMetricsUpdated = true
            }
        */

        return false
    });


    if(result){
        return c.json({message: 'success'}, 200);
    }else {
        return c.json({message: 'failed'}, 401);
    }
})
