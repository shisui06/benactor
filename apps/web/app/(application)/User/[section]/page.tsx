import { UpdateUserForm } from "@/features/application/user/forms/editUserForm"

type PageProps = {
  params: Promise<{ section: string }>
}

export default async function page({ params }: PageProps) {
  const {section} = await params
  switch(section){
    case 'section':
    default:
    return (<UpdateUserForm />)
  }
}