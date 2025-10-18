import { ReactNode } from "react";
import { Navbar } from "@/components/navbar";
import { ProfileDemo } from "@/components/profiles";
import { MetricCarousel } from "@/components/metricCarousel";

interface OrganisationLayoutProps {
  children: ReactNode;
}

// Assurez-vous que vous exportez aussi le composant nommé
export default function OrganisationLayout({ children }: OrganisationLayoutProps) {
  // Navigation items
  const navItems = [
    { title: "Seats", subTitle: "" },
    { title: "Company", subTitle: "" },
    { title: "Missions", subTitle: "" },
    { title: "Applications", subTitle: "" },
    { title: "Branding", subTitle: "" },
  ];

  // Données pour les metrics cards
  const metricCards = [
    {
      title: "2",
      description: "Admins",
      value: "Total administrators"
    },
    {
      title: "246",
      description: "User you represent",
      value: "Active users"
    },
    {
      title: "32",
      description: "Total Tasks",
      value: "This month"
    }
  ];

  return (
    <>
      <div className="w-full p-4 border-b">
        {/* Header */}
        <div className="mb-6">
          <ProfileDemo />
        </div>

        {/* Navigation */}
        <div className="mb-6">
          <Navbar list={navItems} size="sm" />
        </div>

        {/* Metrics Carousel */}
        <div className="mb-6">
          <MetricCarousel list={metricCards} />
        </div>
      </div>
      
      {/* Contenu enfant */}
      <div className="p-4">
        {children}
      </div>
    </>
  );
}