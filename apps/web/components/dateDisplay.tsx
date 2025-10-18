'use client'

import { useEffect, useRef, useState } from "react"

type DateDisplayProps = {
    variant: 'date' | 'time' | 'countdown' | 'auto'
    startDate: Date
    endDate: Date
    color?: 'green' | 'red' | 'default'
}

const DAYS_THRESHOLD = 7

export function DateDisplay({ 
    variant, 
    startDate,
    endDate,
}: DateDisplayProps) {
    const [currDate, setCurrDate] = useState(new Date());

    // NOW - START
    const daysFromNowToStart = useRef(daysBetween(currDate, startDate))
    const hoursFromNowToStart = useRef(hoursBetween(currDate, startDate))

    // START - END
    const isStartToEndSameDay = useRef(startDate.getDate() === endDate.getDate())
    const daysFromStartToEnd = useRef(daysBetween(startDate, endDate))
    const hoursFromStartToEnd = useRef(hoursBetween(startDate, endDate))

    // Fonction pour formater l'heure au format "HH:mm"
    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit'
        }).replace(':', ':');
    }

    // Fonction pour formater la date au format "YYYY/MM/DD"
    const formatDate = (date: Date) => {      
        // Utiliser les getters de Date directement
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}/${month}/${day}`;
    }

    const formatFull = (date: Date) => {
        return `${formatDate(date)} ${formatTime(date)}`
    }

    // Fonction pour calculer le nombre de jours entre deux dates
    function daysBetween(date1: Date, date2: Date): number {
        const ONE_DAY = 1000 * 60 * 60 * 24; // The number of milliseconds in one day
        const differenceMs = Math.abs(date1.getTime() - date2.getTime()); // Calculate the difference in milliseconds
        return Math.round(differenceMs / ONE_DAY); // Convert back to days and return
    }
    
    function hoursBetween(date1: Date, date2: Date): number {
        const ONE_HOUR = 1000 * 60 * 60; // The number of milliseconds in one hour
        const differenceMs = Math.abs(date1.getTime() - date2.getTime()); // Calculate the difference in milliseconds
        return Math.round(differenceMs / ONE_HOUR); // Convert back to hours and return
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrDate(()=>{
                return new Date()
            })
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        daysFromNowToStart.current = daysBetween(currDate, startDate)
        hoursFromNowToStart.current = hoursBetween(currDate, startDate)
    }, [currDate, startDate])

    useEffect(() => {
        isStartToEndSameDay.current = startDate.getDate() === endDate.getDate()
        daysFromStartToEnd.current = daysBetween(startDate, endDate)
        hoursFromStartToEnd.current = hoursBetween(startDate, endDate)
    }, [startDate, endDate])

    const dateRenderer = () => {
        if(isStartToEndSameDay.current){
            return (
                <>
                    <p>{`${formatFull(startDate)} - ${formatTime(endDate)}`}</p>
                </>
            )
        }
        else {
            return (
                <>
                    <p>{`${formatFull(startDate)}`}</p>
                    <p>{`${formatFull(endDate)}`}</p> 
                </>
            )
        }
    }

    const timeRenderer = () => {
        if(isStartToEndSameDay.current){
            return (
                <>
                    <p>{`${formatTime(startDate)} - ${formatTime(endDate)}`}</p>
                </>
            )
        }
        else {
            return (
                <>
                    <p>{`${formatTime(startDate)}`}</p>
                    <p>{`${formatTime(endDate)}`}</p> 
                </>
            )
        }
    }

    const countdownRenderer = () => {
        const displayHours = daysFromNowToStart.current <= 0 
        return (
            <>
                <p>In {`${displayHours? hoursFromNowToStart.current : daysFromNowToStart.current} ${displayHours ? "hours" : "days"}`}</p>
            </>
        )   
    }

    const autoRenderer = () => {
        if(daysFromNowToStart.current <= DAYS_THRESHOLD){
            return countdownRenderer()
        } else {
            return dateRenderer()
        }
    }

    // Rendu selon le variant
    const renderContent = () => {
        if (!variant) return null;
        switch (variant) {
            case 'date':
                return dateRenderer()
            case 'time':
                return timeRenderer()
            case 'countdown':
                return countdownRenderer()
            case 'auto':
                return autoRenderer()
            default:
                return dateRenderer()
        }
    }

    return (
        <div className="text-gray-800">
            {currDate && startDate && endDate && renderContent()}
        </div>
    );
}

export default DateDisplay;