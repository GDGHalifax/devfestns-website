import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

const EVENT_URL =
  'https://gdg.community.dev/events/details/google-gdg-halifax-presents-devfest-2026-nova-scotia-edition/';

describe('App', () => {
  it('renders the DevFest 2026 event title, date, time, and GDG Halifax branding', () => {
    render(<App />);
    expect(screen.getAllByText(/DevFest 2026: Nova Scotia Edition/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Saturday, Dec 5, 2026/i)).toBeInTheDocument();
    expect(screen.getAllByText(/10:00 AM – 4:00 PM AST/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GDG Halifax/i).length).toBeGreaterThan(0);
  });

  it('links RSVP Now buttons to the canonical GDG Halifax event page', () => {
    render(<App />);
    const rsvpButtons = screen.getAllByRole('link', { name: /RSVP Now/i });
    expect(rsvpButtons.length).toBeGreaterThan(0);
    rsvpButtons.forEach((button) => {
      expect(button).toHaveAttribute('href', EVENT_URL);
    });
  });

  it('does not render stale placeholder or old co-host copy', () => {
    render(<App />);
    expect(screen.queryByText(/Coming Soon/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Apply to Speak/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/GDG Sydney/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Hybrid/i)).not.toBeInTheDocument();
  });

  it('renders both featured speakers, their sessions, photos, and LinkedIn link', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'François Légaré' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Olayinka Peter Oluwafemi' })).toBeInTheDocument();

    expect(
      screen.getAllByText(
        /From Low-Code to Custom Agents: Scaling Generative AI Across Bell Canada with Google Cloud/i,
      ).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(
        /Real-Time Multimodal RAG with Gemini 2\.0 & the Multimodal Live API on Vertex AI/i,
      ).length,
    ).toBeGreaterThan(0);

    expect(screen.getByAltText('François Légaré')).toBeInTheDocument();
    expect(screen.getByAltText('Olayinka Peter Oluwafemi')).toBeInTheDocument();

    const linkedinLink = screen.getByRole('link', { name: /LinkedIn Profile/i });
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/flegare/');
  });

  it('renders the full 8-item event agenda including keynote highlights', () => {
    render(<App />);
    expect(screen.getByText(/Check-In, Coffee & Morning Networking/i)).toBeInTheDocument();
    expect(screen.getByText(/Opening Keynote: Welcome to DevFest 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/Amani Medini/i)).toBeInTheDocument();
    expect(screen.getByText(/Catered Lunch & Community Networking/i)).toBeInTheDocument();
    expect(screen.getByText(/Afternoon Coffee Break & Community Networking/i)).toBeInTheDocument();
    expect(screen.getByText(/Closing Remarks & Group Photo/i)).toBeInTheDocument();
    expect(screen.getByText(/Raffle Prizes, GDG Swag & Final Wrap-Up/i)).toBeInTheDocument();
  });

  it('renders all four organizers with their GDG profile links', () => {
    render(<App />);
    const organizers = [
      { name: 'Shereef Marzouk', url: 'https://gdg.community.dev/u/m9w38y/' },
      { name: 'Hadear Marzooque', url: 'https://gdg.community.dev/u/hadear/' },
      { name: 'Radwa Mohamed', url: 'https://gdg.community.dev/u/mw4p8a/' },
      { name: 'Mohamed Ensan Ibrahim', url: 'https://gdg.community.dev/u/m55pmd/' },
    ];

    organizers.forEach(({ name, url }) => {
      const link = screen.getByRole('link', { name: new RegExp(name, 'i') });
      expect(link).toHaveAttribute('href', url);
    });
  });

  it('renders Community Partner H.M. Immigratr with logo and website link', () => {
    render(<App />);
    const logo = screen.getByAltText('H.M. Immigratr logo');
    expect(logo).toBeInTheDocument();
    const partnerLink = logo.closest('a');
    expect(partnerLink).toHaveAttribute('href', 'https://www.immigratr.com');
  });

  it('handles Become a Sponsor button click', () => {
    const originalLocation = window.location;
    delete window.location;
    window.location = { href: '' };

    render(<App />);
    const sponsorButton = screen.getByText(/Become a Sponsor/i);
    sponsorButton.click();

    expect(window.location.href).toBe('mailto:gdghalifax@gmail.com');

    window.location = originalLocation;
  });

  it('renders Google Maps link for non-Apple devices', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      configurable: true,
    });
    render(<App />);
    const mapsLink = screen.getByText(/Volta, 1800 Argyle St, Halifax/i).closest('a');
    expect(mapsLink).toHaveAttribute('href', 'https://maps.app.goo.gl/ZworZ4NuEP5fghMo6');
  });

  it('renders Apple Maps link for Apple devices', () => {
    Object.defineProperty(navigator, 'userAgent', {
      value:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.1 Safari/605.1.15',
      configurable: true,
    });
    render(<App />);
    const mapsLink = screen.getByText(/Volta, 1800 Argyle St, Halifax/i).closest('a');
    expect(mapsLink).toHaveAttribute('href', 'https://maps.apple/p/6uG9ZR9Q7Y.8AQ');
  });
});
