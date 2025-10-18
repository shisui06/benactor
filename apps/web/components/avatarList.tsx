import { Avatar, AvatarFallback } from "@workspace/ui/components/avatar";

type AvatarListProps = {
  users: Array<{
    first_name: string;
    last_name: string;
    image_url?: string;
  }>;
  limit: number;
  onAddUser?: () => void;
  onExpand?: () => void;
};

const DISPLAYED_AVATARS = 4;

function userFallBackName(firstName: string, lastName: string) {
  let firstLetter = !!firstName ? firstName[0] : "";
  let lastLetter = !!lastName ? lastName[0] : "";
  return `${firstLetter}${lastLetter}`;
}

const AvatarWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-fit h-fit rounded-3xl flex items-center justify-center border-2 border-white">
    {children}
  </div>
)

export function AvatarList({ users, limit, onExpand, onAddUser }: AvatarListProps) {
  // const availablePlaces = limit - occupiedPlaces;

  return (
    <div className="flex flex-row">
      {users.slice(0, DISPLAYED_AVATARS).map((user, index) => (
        <div key={`${user.first_name}-${user.last_name}-${index}`} className="relative -mx-2 first:m-0">
          <AvatarWrapper>
            <Avatar className="rounded-lg">
              <AvatarFallback className="uppercase">
                {userFallBackName(user.first_name, user.last_name)}
              </AvatarFallback>
            </Avatar>
          </AvatarWrapper>
        </div>
      ))}
      { limit !== DISPLAYED_AVATARS && 
        <div className="relative -mx-2 first:m-0 pointer-events-none">
          <AvatarWrapper>
            <Avatar className="rounded-lg " >
              <AvatarFallback className="uppercase text-xs pointer-events-auto cursor-pointer hover:bg-gray-200" onClick={users.length <= limit ? onAddUser : onExpand}>
                {`${users.length <= limit ? "+" : "..."}`}
              </AvatarFallback>
            </Avatar>
          </AvatarWrapper>
        </div>
      }
    </div>
  );
}

