import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    title: {
        template: '%s | Anty Dark System',
        default: 'Anty Dark System: Guinevere Builds Hub'
    },
    description: '#1 Guinevere Main in Slovakia - Top 5 Builds for Season 38'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-white" style={{ background: 'linear-gradient(135deg, #0f0d23 0%, #1a1535 50%, #0f0d23 100%)' }}>
                <div className="flex flex-col min-h-screen">
                    <main className="grow">{children}</main>
                </div>
            </body>
        </html>
    );
}
