import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className='description'>
                <p>
                    Plan and organize your events effortlessly with Event Planner. From
                    birthdays to corporate meetings, we've got you covered.
                </p>
                <button className='get-started-button'>
                    Get Started
                </button>
            </section>
            <section className='events_categories'>
                <ul>
                    <h2>Social Events</h2>
                    <li>Birthday parties</li>
                    <li>Anniversary</li>
                    <li>Wedding</li>
                    <li>Baby Shower</li>
                    <li>Graduation parties</li>
                    <li>Family Reunions</li>
                </ul>
                <ul>
                    <h2>Entertainment Events</h2>
                    <li>Concerts</li>
                    <li>Music Festivals</li>
                    <li>Film Screenings</li>
                    <li>Comedy Shows</li>
                    <li>Art Exhibitions</li>
                    <li>Cultural Events</li>
                </ul>
                <ul>
                    <h2>Community Events</h2>
                    <li>Fundraising Events</li>
                    <li>Charity Goals</li>
                    <li>Volunteer Drives</li>
                    <li>Neighborhood Block Parties</li>
                    <li>Community Festivals</li>
                    <li>Cultural Celebrations</li>
                </ul>
            </section>
            <section className='features'>
                <h2>Features</h2>
                <ul>
                    <li>Easy event creation and management</li>
                    <li>Customizable event templates</li>
                    <li>Guest list management</li>
                    <li>Real-time Collaborations</li>
                    <li>Reminders and notifications</li>
                    <li></li>
                </ul>
            </section>
            <section className='testimonials'>
                <h2>Testimonials</h2>
                <div className='testimonial'>
                    <p>
                    "Event Planner made organizing my wedding a breeze. Highly Recommended"
                    <p className='author'>- Diomar Mangubat</p>
                </p>

                <p>
                    "I use Event Planner for all my corporate events. It saves me so much time and effort!"
                    <p className='author'>- ka intimate ni Diomar Mangubat</p>
                </p>
                </div>
            </section>
            <section className='contact'>

            </section>

        </div>
    );
};

export default EventPlanner;
