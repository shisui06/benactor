import { zValidator } from "@hono/zod-validator";
import createV1App from "../createApp";
import { userCreateSchema, userQueryRelations, userSelectSchema, userUpdateSchema, UserWithDetails } from "../../requests/user";
import db from "@packages/database/db";
import { selectById } from "../../requests/general";
import { usersMetrics, usersSettings, userDetails, users, userSocials, userEmergencyContacts } from "@packages/database/schemas";
import { authAgentMiddleware } from "../middleware/authAgent.middleware";
import { eq } from "drizzle-orm";
import { authResponseFailed, authResponseSucess } from "../lib/authAgent";

const userRoute = createV1App()
.get("/", zValidator('query', userQueryRelations), async (c) => {
    const query = c.req.valid("query");
    const result = await db.query.users.findMany({
        limit: query.limit,
        offset: query.offset,
        with:{
            details: query.insert.includes('details') || undefined,
            socials: query.insert.includes('socials') || undefined,
            emergency: query.insert.includes('emergency') || undefined,
            settings: query.insert.includes('settings') || undefined,
            metrics: query.insert.includes('metrics') || undefined,
        }
    })
    if (result) {
        return c.json(result, 200);
    } else {
        return c.json([], 200);
    }
}).get('/:id', zValidator('param', selectById), zValidator('query', userQueryRelations.omit({ limit: true, offset: true }) ) , async (c) => {
    const param = c.req.valid('param')
    const query = c.req.valid('query')
    // Find first user with id
    const result = await db.query.users.findFirst({
        with: {
            details: query.insert.includes('details') || undefined,
            socials: query.insert.includes('socials') || undefined,
            emergency: query.insert.includes('emergency') || undefined,
            settings: query.insert.includes('settings') || undefined,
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

}).post("/", zValidator('json', userCreateSchema), authAgentMiddleware,  async (c) => {
    const json = c.req.valid('json')
    const authAgent = c.var.authAgent

    if (!authAgent) {
        // - Handle auth agent missing
        return c.json({ error: 'Auth failed' }, 401);
    }

    const auth = await authAgent.signUp({email: json.email, password: json.password})
    
    if(auth.error || !auth.data || !auth.data.user) {
        // - Handle auth signup error
        return c.json({ error: 'Auth signup failed' }, 401);
    }

    const authUserId = auth.data.user.id
    // While using transaction, if any error occurs, the transaction is rolled back
    const result = await db.transaction(async (tsx) => {
        // - ONE-TO-ONE tables        
       //   METRICS
        const [insertedUsersMetrics] = await tsx.insert(usersMetrics).values({}).returning()
        if(!insertedUsersMetrics) {
            tsx.rollback()
        }
        //  SETTINGS
        const [insertedSettings] = await tsx.insert(usersSettings).values({}).returning()
        if(!insertedSettings) {
            tsx.rollback()
        }
        //  DETAILS
        const [insertedDetails] = await tsx.insert(userDetails).values({
            first_name: json.first_name,
            last_name: json.last_name,
        }).returning()
        if(!insertedDetails) {
            tsx.rollback()
        }
        //  SOCIALS
        const [insertedSocials] = await tsx.insert(userSocials).values({
            phone: json.phone,
            email: json.email,
            linkedin: json.linkedin,
        }).returning()
        if(!insertedSocials) {
            tsx.rollback()
        }
        //  EMERGENCY
        const [insertedEmergency] = await tsx.insert(userEmergencyContacts).values({}).returning()
        if(!insertedEmergency) {
            tsx.rollback()
        }
        // - Insert user
        if( authUserId && insertedDetails && insertedSocials && insertedSettings && insertedEmergency && insertedUsersMetrics ) {
            const [insertedUser] = await tsx.insert(users).values({
                auth_id: authUserId,
                detail_id: insertedDetails.id,
                social_id: insertedSocials.id,
                settings_id: insertedSettings.id,
                emergency_id: insertedEmergency.id,
                metrics_id: insertedUsersMetrics.id,
            }).returning()
            return {...insertedUser, user_details: insertedDetails} as UserWithDetails
        }
        else {
            tsx.rollback()
        }
    })

    if(result) {
        return c.json(authResponseSucess(auth, result), 200);
    } else {
        return c.json(authResponseFailed(auth.error), 401);
    }
}).put("/:id", zValidator('param', selectById), zValidator('json', userUpdateSchema), async (c) => {
    const { id } = c.req.valid('param')
    const json = c.req.valid('json')
    // const result = await db.update
    const result = await db.transaction(async (tsx) => {
       let isMetricsUpdated, isSettingsUpdated, isDetailsUpdated, isSocialsUpdated, isEmergencyUpdated = false

        // Make sure the user exists
        const user = await tsx.query.users.findFirst({
            where: ( fields, operator ) => {
                return operator.eq(fields.id, id)
            }
        })
        if(!user) {
            return [ isMetricsUpdated, isSettingsUpdated, isDetailsUpdated, isSocialsUpdated, isEmergencyUpdated ]
        }
        // - ONE-TO-ONE tables        
       //   METRICS
        if(json.metrics) {
            const [metricsUpdated] = await tsx.update(usersMetrics).set({...json.metrics}).where(eq( usersMetrics.id, user.metrics_id )).returning()
            isMetricsUpdated = true
        }
        // DETAILS
        if(json.details) {
            const [detailsUpdated] = await tsx.update(userDetails).set({...json.details}).where(eq( userDetails.id, user.detail_id )).returning()
            isDetailsUpdated = true
            console.log(detailsUpdated, '__detailsUpdated')
        }
        // SETTINGS
        // SOCIALS
        // EMERGENCY

       return [isMetricsUpdated, isSettingsUpdated, isDetailsUpdated, isSocialsUpdated, isEmergencyUpdated]
    });

    if(result){
        return c.json({message: 'success'}, 200);
    }else {
        return c.json({message: 'failed'}, 401);
    }
}).delete('/:id', zValidator('param', selectById), authAgentMiddleware, async (c) => {})

export default userRoute;

// QUERY
// localhost:3000/api/v1/users?withUserDetails=true&withUserSocials=true

// PARAM
// localhost:3000/api/v1/users/:id

// JSON
/*
    fetch("http://localhost:3000/api/v1/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: "test@test.com",
            password: "test",
            first_name: "test",
            last_name: "test",
            location: "test",
            image_url: "test",
            languages: ["test"],
            skills: ["test"],
            phone: "test",
            linkedin: "test",
        }),
    })
* */