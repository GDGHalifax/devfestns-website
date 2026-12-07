/* global __APP_VERSION__ */
import React from 'react';
import {
  AGENDA_ITEMS,
  COMMUNITY_PARTNERS,
  EVENT_DETAILS,
  ORGANIZERS,
  SPEAKERS,
  TRACKS,
} from './data/eventData';

/**
 * Main landing page component for DevFest 2026: Nova Scotia Edition.
 * @returns {React.JSX.Element} The rendered application layout.
 */
function App() {
  const isAppleDevice =
    typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);
  const mapsUrl = isAppleDevice ? EVENT_DETAILS.appleMapsUrl : EVENT_DETAILS.googleMapsUrl;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-google-blue selection:text-white">
      <header className="bg-white/95 backdrop-blur-sm shadow-sm border-b-[3px] border-b-google-blue sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="flex space-x-1" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-google-red"></div>
                <div className="w-3 h-3 rounded-full bg-google-blue"></div>
                <div className="w-3 h-3 rounded-full bg-google-yellow"></div>
                <div className="w-3 h-3 rounded-full bg-google-green"></div>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800 hidden sm:block">
                {EVENT_DETAILS.organizer}
              </span>
              <span className="font-bold text-xl tracking-tight text-slate-800 sm:hidden">GDG</span>
            </div>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center space-x-6">
              <a
                href="#about"
                className="text-sm font-medium text-slate-600 hover:text-google-blue transition-colors"
              >
                About
              </a>
              <a
                href="#speakers"
                className="text-sm font-medium text-slate-600 hover:text-google-blue transition-colors"
              >
                Speakers
              </a>
              <a
                href="#agenda"
                className="text-sm font-medium text-slate-600 hover:text-google-blue transition-colors"
              >
                Agenda
              </a>
              <a
                href="#organizers"
                className="text-sm font-medium text-slate-600 hover:text-google-blue transition-colors"
              >
                Organizers
              </a>
              <a
                href="#partners"
                className="text-sm font-medium text-slate-600 hover:text-google-blue transition-colors"
              >
                Partners
              </a>
            </nav>

            <a
              href={EVENT_DETAILS.chapterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-md font-medium text-white bg-google-blue hover:bg-[#3367d6] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-google-blue"
            >
              Join GDG Halifax
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-green-50 text-google-green text-sm font-semibold mb-6 border border-green-100">
            {EVENT_DETAILS.format}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-6 leading-tight">
            Build, Secure, Scale: <br className="hidden sm:block" />
            <span className="text-google-blue">Developers and Builders in the Agentic Era</span>
          </h1>

          <h2 className="mt-4 text-xl md:text-2xl text-slate-600 font-medium">
            {EVENT_DETAILS.title}
          </h2>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-3 sm:gap-4">
            <div className="flex items-center text-slate-700 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-200">
              <svg
                className="w-5 h-5 mr-2 text-google-red shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="font-semibold text-sm sm:text-base">{EVENT_DETAILS.date}</span>
            </div>

            <div className="flex items-center text-slate-700 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-200">
              <svg
                className="w-5 h-5 mr-2 text-google-yellow shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-semibold text-sm sm:text-base">{EVENT_DETAILS.time}</span>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-slate-700 bg-slate-50 px-5 py-2.5 rounded-full border border-slate-200 hover:bg-slate-100 hover:text-google-blue hover:border-google-blue/30 transition-colors cursor-pointer"
            >
              <svg
                className="w-5 h-5 mr-2 text-google-green shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="font-semibold text-sm sm:text-base">
                {EVENT_DETAILS.locationLabel}
              </span>
            </a>
          </div>

          <div className="mt-12 px-4 sm:px-0 flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href={EVENT_DETAILS.chapterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 border border-transparent text-lg font-bold rounded-md text-white bg-google-blue hover:bg-[#3367d6] focus:outline-none focus:ring-4 focus:ring-google-blue/30 transition-all shadow-md hover:shadow-lg"
            >
              Join GDG Halifax
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
            <a
              href="#agenda"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 border-2 border-google-blue text-lg font-bold rounded-md text-slate-900 bg-transparent hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-google-blue/30 transition-all shadow-sm hover:shadow-md"
            >
              View Agenda
            </a>
          </div>
        </section>

        {/* About the Event */}
        <section id="about" className="bg-white py-14 border-t border-slate-100 scroll-mt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">About the Event</h2>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed font-medium">
              {EVENT_DETAILS.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {EVENT_DETAILS.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-medium border border-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Tracks Section */}
        <section className="bg-slate-50 py-16 sm:py-20 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TRACKS.map((track) => (
                <div
                  key={track.id}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow"
                >
                  <div
                    className={`w-16 h-16 ${track.iconBg} rounded-full flex items-center justify-center mb-6`}
                  >
                    <div className={`w-8 h-8 ${track.iconDot} rounded-full`}></div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{track.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{track.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Speakers */}
        <section id="speakers" className="py-20 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Featured Speakers
              </h2>
              <p className="text-lg text-slate-600">
                Industry leaders and Google Developer Experts who shared insights on building
                production AI and agentic systems.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SPEAKERS.map((speaker) => (
                <article
                  key={speaker.id}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-6">
                      <img
                        src={speaker.photo}
                        alt={speaker.name}
                        loading="lazy"
                        className={`w-24 h-24 rounded-full object-cover ring-4 ${speaker.accentRing} shrink-0`}
                      />
                      <div>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${speaker.badgeStyle}`}
                        >
                          {speaker.badge}
                        </span>
                        <h3 className="text-2xl font-bold text-slate-900">{speaker.name}</h3>
                        <p className="text-slate-600 font-medium mt-1">{speaker.role}</p>
                        {speaker.linkedin && (
                          <a
                            href={speaker.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center mt-2 text-sm font-semibold text-google-blue hover:underline"
                          >
                            LinkedIn Profile
                            <svg
                              className="w-4 h-4 ml-1"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{speaker.bio}</p>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-google-blue">
                        {speaker.session.label}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {speaker.session.time}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {speaker.session.title}
                    </h4>
                    {speaker.session.audienceLevel && (
                      <p className="text-xs font-semibold text-slate-500 mb-2">
                        Audience Level: {speaker.session.audienceLevel}
                      </p>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {speaker.session.abstract}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {speaker.session.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Event Agenda */}
        <section id="agenda" className="py-20 bg-slate-50 border-t border-slate-200 scroll-mt-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Event Agenda</h2>
              <p className="text-lg text-slate-600">
                {EVENT_DETAILS.fullDate} · {EVENT_DETAILS.time}
              </p>
            </div>

            <div className="space-y-4">
              {AGENDA_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl p-6 border border-slate-200 border-l-4 ${item.borderStyle} shadow-sm flex flex-col md:flex-row md:items-start gap-4 md:gap-8`}
                >
                  <div className="md:w-48 shrink-0">
                    <p className="font-bold text-slate-900 text-sm sm:text-base">{item.time}</p>
                    <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.badgeStyle}`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">{item.title}</h3>
                    {item.speaker && (
                      <p className="text-sm font-semibold text-google-blue mt-1">{item.speaker}</p>
                    )}
                    {item.description && (
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-2">
                        {item.description}
                      </p>
                    )}
                    {item.highlights && (
                      <ul className="mt-3 space-y-1.5 text-sm sm:text-base text-slate-600 list-disc list-inside">
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href={EVENT_DETAILS.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-md text-white bg-google-blue hover:bg-[#3367d6] focus:outline-none focus:ring-4 focus:ring-google-blue/30 transition-all shadow-md hover:shadow-lg"
              >
                View Event Page
              </a>
            </div>
          </div>
        </section>

        {/* Meet the Organizers */}
        <section id="organizers" className="py-20 bg-white border-t border-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Meet the Organizers
              </h2>
              <p className="text-lg text-slate-600">
                DevFest 2026: Nova Scotia Edition was organized by the {EVENT_DETAILS.organizer} team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ORGANIZERS.map((organizer) => (
                <a
                  key={organizer.id}
                  href={organizer.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center flex flex-col items-center hover:shadow-md hover:border-google-blue/40 transition-all"
                >
                  <img
                    src={organizer.photo}
                    alt={organizer.name}
                    loading="lazy"
                    className="w-20 h-20 rounded-full object-cover mb-4 ring-2 ring-slate-200"
                  />
                  <h3 className="text-lg font-bold text-slate-900">{organizer.name}</h3>
                  <p className="text-sm text-google-blue font-medium mt-1">{organizer.role}</p>
                  {organizer.company && (
                    <p className="text-xs text-slate-500 mt-1">{organizer.company}</p>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Community Partners */}
        <section
          id="partners"
          className="py-20 bg-slate-50 border-t border-slate-200 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-12">Community Partners</h2>
            <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
              {COMMUNITY_PARTNERS.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center w-64 h-36 hover:shadow-md transition-shadow"
                >
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    loading="lazy"
                    className="max-h-16 w-auto object-contain mb-2"
                  />
                  <span className="text-sm font-semibold text-slate-700">{partner.name}</span>
                </a>
              ))}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                window.location.href = 'mailto:' + 'gdghalifax' + '@' + 'gmail.com';
              }}
              className="inline-flex items-center px-6 py-3 border-2 border-slate-300 text-base font-bold rounded-md text-slate-700 bg-transparent hover:bg-slate-100 hover:border-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all cursor-pointer"
            >
              Sponsor Future Events
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center space-x-2 mb-6" aria-hidden="true">
            <div className="w-2 h-2 rounded-full bg-google-red"></div>
            <div className="w-2 h-2 rounded-full bg-google-blue"></div>
            <div className="w-2 h-2 rounded-full bg-google-yellow"></div>
            <div className="w-2 h-2 rounded-full bg-google-green"></div>
          </div>
          <div className="flex justify-center gap-6 mb-4 text-sm">
            <a
              href={EVENT_DETAILS.chapterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors"
            >
              {EVENT_DETAILS.organizer}
            </a>
            <a
              href={EVENT_DETAILS.rsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Event Page
            </a>
          </div>
          <p className="font-medium text-sm text-slate-400">
            © 2026 {EVENT_DETAILS.organizer} · {EVENT_DETAILS.title}. All rights reserved.
          </p>
          <p className="mt-2 text-xs text-slate-500">v{__APP_VERSION__}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
