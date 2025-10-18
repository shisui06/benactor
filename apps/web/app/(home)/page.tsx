"use client";

import Image from "next/image";
import { MetricCarousel } from "@/components/metricCarousel";

export default function HomePage() {
  // Données pour le MetricCarousel
  const carouselMetrics = [
    {
      title: "10",
      description: "Organisation's",
      value: "Bring an impact with us."
    },
    {
      title: "1032",
      description: "Users",
      value: "Thank you."
    },
    {
      title: "3000$+",
      description: "Profits goes back to the cause",
      value: "Profits goes to a cause."
    },
    {
      title: "0",
      description: "Meetings",
      value: "Some things are better left unplanned."
    },
    {
      title: "0",
      description: "Tasks completed",
      value: "Thank you."
    }, 
  ];

  // Données des membres de l'équipe avec des images uniques
  const teamMembers = [
    {
      name: "Pierre",
      description: "That's not really me",
      imageSrc: "/team/pierre.webp"
    },
    {
      name: "Tamoor",
      description: "That's not really me",
      imageSrc: "/team/tamoor.webp"
    },
    {
      name: "Levi",
      description: "That's not really me",
      imageSrc: "/team/levi.webp"
    }
  ];

  return (
    <div className="flex flex-col w-full px-8">
      {/* Utilisation du MetricCarousel pour les métriques principales */}
      <div className="mb-8">
        <MetricCarousel list={carouselMetrics} />
      </div>

      {/* About Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">About</h2>
        <p className="text-gray-700 mb-2">
          We are a non-profit web platform dedicated to empowering volunteers and their managers to work together seamlessly.
          Our mission is to connect people with meaningful opportunities, enabling volunteers to self-assign tasks that match their skills and
          interests, while managers efficiently organize and track their teams.
        </p>
        <p className="text-gray-700 mb-2">
          But our commitment doesn't stop there. As a non-profit, we believe in giving back.
          A portion of our efforts directly supports important causes, amplifying the impact we create together.
        </p>
        <p className="text-gray-700 mb-4">
          Join us in making a difference, together.
        </p>
      </div>

      {/* Team Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">The team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="relative bg-gray-200 p-4 rounded-lg">
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-gray-500 mb-2">{member.description}</p>
              
              <div className="w-full h-32 relative bg-gray-300 mb-2">
                <Image 
                  src={member.imageSrc}
                  alt={`${member.name}'s photo`}
                  fill
                  objectFit="cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23cccccc'/%3E%3C/svg%3E";
                  }}
                />
              </div>
              
              <div className="absolute bottom-4 right-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}