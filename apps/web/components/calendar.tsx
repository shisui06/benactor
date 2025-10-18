"use client";

import Image from "next/image";
import { useState } from "react";

// Types pour les événements
type EventAttendee = {
  id: string;
  name: string;
  imageUrl?: string;
};

type CalendarEvent = {
  id: string;
  name: string;
  time: string;
  timeRange?: string;
  attendees: EventAttendee[];
  isAttendable: boolean;
  userLimit?: number;
  currentUsers?: number;
};

// Sous-composant TimelineView
const TimelineView = ({ 
  events, 
  currentDate = new Date(),
  onAttend 
}: { 
  events: CalendarEvent[]; 
  currentDate?: Date;
  onAttend: (eventId: string) => void;
}) => {
  const dateOptions = { month: 'long', year: 'numeric' };
  const currentMonthYear = currentDate.toLocaleDateString('fr-FR', dateOptions as any);
  
  // Navigation des jours
  const days = ["Today", "Tomorrow", "29 Jan", "30 Jan", "31 Jan"];

  return (
    <div className="w-full">
      {/* En-tête avec titre et navigation */}
      <div className="bg-gray-800 text-white p-4 rounded-t-lg">
        <h2 className="text-2xl font-bold">Composant the calendrier | Mode timeline</h2>
      </div>
      
      {/* Sélecteur de vue */}
      <div className="flex border-b">
        <button className="px-4 py-2 bg-gray-200 font-medium">Timeline</button>
        <button className="px-4 py-2 text-gray-500">Calendar</button>
        <div className="ml-auto flex items-center">
          <button className="px-2">&lt;</button>
          <span>{currentMonthYear}</span>
          <button className="px-2">&gt;</button>
        </div>
      </div>
      
      {/* Navigation des jours */}
      <div className="flex border-b overflow-x-auto">
        {days.map((day, index) => (
          <button key={index} className="px-4 py-2 whitespace-nowrap">
            {day}
          </button>
        ))}
      </div>
      
      {/* Liste des événements */}
      <div className="overflow-y-auto max-h-[600px]">
        {events.map((event) => (
          <div key={event.id} className="bg-gray-200 p-4 m-2 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="16" y1="2" x2="16" y2="6"></line>
                    <line x1="8" y1="2" x2="8" y2="6"></line>
                    <line x1="3" y1="10" x2="21" y2="10"></line>
                  </svg>
                  <span className="font-medium">{event.name}</span>
                </div>
                <div className="text-sm text-gray-600 ml-7">
                  {event.time}{event.timeRange && ` - ${event.timeRange}`}
                  <span className="ml-2 text-xs bg-gray-300 px-1 rounded">#{event.id}</span>
                </div>
              </div>
              
              <button className="p-1 rounded">
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="1"></circle>
                  <circle cx="19" cy="12" r="1"></circle>
                  <circle cx="5" cy="12" r="1"></circle>
                </svg>
              </button>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              {/* Bouton Attend - visible/caché selon isAttendable */}
              <button 
                onClick={() => onAttend(event.id)}
                className={`px-4 py-1 rounded bg-white ${!event.isAttendable ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={!event.isAttendable}
              >
                Attend
              </button>
              
              {/* Affichage des participants ou du ratio */}
              <div className="flex items-center">
                {event.isAttendable ? (
                  <div className="flex -space-x-2">
                    {event.attendees.map((attendee, index) => (
                      <div key={index} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                        <Image 
                          src={attendee.imageUrl || `/avatars/default.png`} 
                          alt={attendee.name}
                          width={36}
                          height={36}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 24 24' fill='%23ddd'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z'/%3E%3C/svg%3E";
                          }}
                        />
                      </div>
                    ))}
                    <button className="w-8 h-8 rounded-full bg-white text-gray-600 border border-gray-300 flex items-center justify-center text-xs font-bold">
                      +
                    </button>
                  </div>
                ) : (
                  <div className="text-sm">
                    {event.currentUsers}/{event.userLimit}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Sous-composant CalendarView
const CalendarView = ({ 
  events, 
  currentDate = new Date(),
  onAttend 
}: { 
  events: CalendarEvent[]; 
  currentDate?: Date;
  onAttend: (eventId: string) => void;
}) => {
  const dateOptions = { month: 'long', year: 'numeric' };
  const currentMonthYear = currentDate.toLocaleDateString('fr-FR', dateOptions as any);
  
  // Jours du calendrier
  const days = ["Today", "Tomorrow", "29 Jan", "30 Jan"];

  // Mini-calendrier pour le mois actuel
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const calendarDays = [];
    const weekDays = ["Di", "Lu", "Ma", "Me", "Je", "Ve", "Sa"];
    
    // Jours de la semaine
    calendarDays.push(
      <div key="weekdays" className="grid grid-cols-7 text-center text-xs">
        {weekDays.map(day => (
          <div key={day} className="py-1">{day}</div>
        ))}
      </div>
    );
    
    // Dates du mois
    const days = [];
    // Jours du mois précédent pour compléter la première semaine
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      days.push(
        <div key={`prev-${i}`} className="py-1 text-gray-400 text-center text-xs">
          {prevMonthDays - i}
        </div>
      );
    }
    
    // Jours du mois actuel
    for (let i = 1; i <= daysInMonth; i++) {
      const isToday = new Date().getDate() === i && 
                      new Date().getMonth() === month && 
                      new Date().getFullYear() === year;
      days.push(
        <div key={i} className={`py-1 text-center text-xs ${isToday ? 'bg-blue-200 rounded-full font-bold' : ''}`}>
          {i}
        </div>
      );
    }
    
    // Jours du mois suivant pour compléter la dernière semaine
    const remainingDays = 7 - (days.length % 7);
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        days.push(
          <div key={`next-${i}`} className="py-1 text-gray-400 text-center text-xs">
            {i}
          </div>
        );
      }
    }
    
    calendarDays.push(
      <div key="month-days" className="grid grid-cols-7">
        {days}
      </div>
    );
    
    return calendarDays;
  };

  // Grouper les événements par jour
  const eventsByDay = days.map(day => ({
    day,
    events: events.filter(event => {
      if (day === "Today" && event.time.includes("Now")) return true;
      if (day === "Tomorrow" && event.time.includes("Tomorrow")) return true;
      if (day.includes("29") && event.time.includes("29")) return true;
      if (day.includes("30") && event.time.includes("30")) return true;
      return false;
    })
  }));

  return (
    <div className="w-full">
      {/* En-tête avec titre et navigation */}
      <div className="bg-gray-800 text-white p-4 rounded-t-lg">
        <h2 className="text-2xl font-bold">Calendrier Component | Mode Calendar</h2>
      </div>
      
      {/* Sélecteur de vue */}
      <div className="flex border-b">
        <button className="px-4 py-2 text-gray-500">Timeline</button>
        <button className="px-4 py-2 bg-gray-200 font-medium">Calendar</button>
        <div className="ml-auto flex items-center">
          <button className="px-2">&lt;</button>
          <span>{currentMonthYear}</span>
          <button className="px-2">&gt;</button>
        </div>
      </div>
      
      {/* Affichage du mini-calendrier */}
      <div className="absolute left-1/3 top-44 bg-white border border-gray-300 shadow-lg p-2 z-10 rounded">
        {generateCalendarDays()}
      </div>
      
      {/* Layout en grille pour les jours */}
      <div className="grid grid-cols-4 gap-4 p-4">
        {eventsByDay.map(({ day, events }) => (
          <div key={day} className="flex flex-col">
            {/* En-tête du jour */}
            <h3 className="text-3xl font-mono mb-2">{day}</h3>
            
            {/* Événements du jour */}
            {events.map(event => (
              <div key={event.id} className="bg-gray-200 p-4 mb-4 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span className="font-medium">{event.name}</span>
                    </div>
                    <div className="text-sm text-gray-600 ml-7">
                      {event.time}{event.timeRange && ` - ${event.timeRange}`}
                      <span className="ml-2 text-xs bg-gray-300 px-1 rounded">#{event.id}</span>
                    </div>
                  </div>
                  
                  <button className="p-1 rounded">
                    <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="1"></circle>
                      <circle cx="19" cy="12" r="1"></circle>
                      <circle cx="5" cy="12" r="1"></circle>
                    </svg>
                  </button>
                </div>
                
                <div className="flex justify-between items-center mt-4">
                  {/* Bouton Attend - visible/caché selon isAttendable */}
                  <button 
                    onClick={() => onAttend(event.id)}
                    className={`px-4 py-1 rounded bg-white ${!event.isAttendable ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={!event.isAttendable}
                  >
                    Attend
                  </button>
                  
                  {/* Affichage des participants ou du ratio */}
                  <div className="flex items-center">
                    {event.isAttendable ? (
                      <div className="flex -space-x-2">
                        {event.attendees.map((attendee, index) => (
                          <div key={index} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white overflow-hidden">
                            <Image
                              src={attendee.imageUrl || `/avatars/default.png`} 
                              alt={attendee.name}
                              width={36}
                              height={36}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 24 24' fill='%23ddd'%3E%3Cpath d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z'/%3E%3C/svg%3E";
                              }}
                            />
                          </div>
                        ))}
                        <button className="w-8 h-8 rounded-full bg-white text-gray-600 border border-gray-300 flex items-center justify-center text-xs font-bold">
                          +
                        </button>
                      </div>
                    ) : (
                      <div className="text-sm">
                        {event.currentUsers}/{event.userLimit}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// Composant principal Calendar
export default function Calendar() {
  const [view, setView] = useState<'timeline' | 'calendar'>('timeline');
  
  // Données d'exemple pour les événements
  const demoEvents: CalendarEvent[] = [
    { 
      id: "1",
      name: "Event Name",
      time: "Now",
      attendees: [
        { id: "user1", name: "User 1", imageUrl: "/avatars/user1.jpg" },
        { id: "user2", name: "User 2", imageUrl: "/avatars/user2.jpg" },
        { id: "user3", name: "User 3", imageUrl: "/avatars/user3.jpg" }
      ],
      isAttendable: true
    },
    { 
      id: "2",
      name: "Event Name",
      time: "In 2 hours",
      attendees: [
        { id: "user1", name: "User 1", imageUrl: "/avatars/user1.jpg" },
        { id: "user2", name: "User 2", imageUrl: "/avatars/user2.jpg" },
        { id: "user3", name: "User 3", imageUrl: "/avatars/user3.jpg" }
      ],
      isAttendable: false,
      currentUsers: 3,
      userLimit: 4
    },
    { 
      id: "3",
      name: "Event Name",
      time: "In 5 Hour",
      attendees: [
        { id: "user1", name: "User 1", imageUrl: "/avatars/user1.jpg" }
      ],
      isAttendable: true
    },
    { 
      id: "4",
      name: "Event Name",
      time: "Tomorrow",
      timeRange: "17:30",
      attendees: [
        { id: "user1", name: "User 1", imageUrl: "/avatars/user1.jpg" },
        { id: "user2", name: "User 2", imageUrl: "/avatars/user2.jpg" },
        { id: "user3", name: "User 3", imageUrl: "/avatars/user3.jpg" }
      ],
      isAttendable: true
    },
    { 
      id: "5",
      name: "Event Name",
      time: "29 Jan",
      timeRange: "02:00 - 10:00",
      attendees: [
        { id: "user1", name: "User 1", imageUrl: "/avatars/user1.jpg" },
        { id: "user2", name: "User 2", imageUrl: "/avatars/user2.jpg" },
        { id: "user3", name: "User 3", imageUrl: "/avatars/user3.jpg" }
      ],
      isAttendable: true
    }
  ];
  
  const handleAttend = (eventId: string) => {
    console.log(`Attending event: ${eventId}`);
    // Implémentation de la logique pour rejoindre un événement
  };
  
  const toggleView = () => {
    setView(view === 'timeline' ? 'calendar' : 'timeline');
  };
  
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-end mb-4">
        <button 
          onClick={toggleView}
          className="px-4 py-2 bg-gray-200 rounded"
        >
          Switch to {view === 'timeline' ? 'Calendar' : 'Timeline'} View
        </button>
      </div>
      
      {view === 'timeline' ? (
        <TimelineView 
          events={demoEvents}
          onAttend={handleAttend}
        />
      ) : (
        <CalendarView 
          events={demoEvents}
          onAttend={handleAttend}
        />
      )}
    </div>
  );
}