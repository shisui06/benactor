import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export type MetricCardProps = {
  title?: string;
  description?: string;
  value?: string;
  isLogo?: boolean;
  onClick?: () => void;
};

export function MetricCard({
  title,
  description,
  value,
  isLogo,
  onClick,
}: MetricCardProps) {
  const hasContent = title || description || value || isLogo;

  if (!hasContent) {
    return (
      <Card className="flex flex-col justify-center items-center h-full place-self-start align self-start">
        <CardContent>
          <p className="text-muted-foreground">No content available</p>
        </CardContent>
      </Card>
    );
  }

  if (isLogo) {
    return (
      <Card className="flex flex-col justify-center items-center h-full">
        <CardContent className="flex items-center justify-center p-4 h-full">
          <div className="w-full h-full flex items-center justify-center">
            <Image
              src={'/logo-benactor1.svg'}
              width={100}
              height={100}
              alt={title ? `${title} logo` : "Card logo"}
              className="w-full h-full min-w-[100px] min-h-[100px] object-contain"
            />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col justify-between h-full min-h-[260px] w-full">
          {(title || description) && (
            <CardHeader>
              {title && (
                <CardTitle className="whitespace-nowrap font-semibold text-4xl">
                  {title}
                </CardTitle>
              )}
              {description && (
                <CardDescription className="text-xl text-muted-foreground">
                  {description}
                </CardDescription>
              )}
            </CardHeader>
          )}
          {(value || onClick) && (
            <CardContent className="flex justify-between items-center p-6 pt-0 gap-10">
              {value && (
                <div className="flex w-full text-base items-center gap-2">
                  <h1 className="text-nowrap">{value}</h1>
                </div>
              )}
              {onClick && (
                <Button variant="outline" size="icon" onClick={onClick}>
                  <ArrowUpRight className="h-8 w-8" />
                </Button>
              )}
            </CardContent>
          )}
    </Card>
  );
}
