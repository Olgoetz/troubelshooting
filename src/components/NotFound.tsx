import { Link } from "@tanstack/react-router";
import React from "react";

const links = [
  { href: "/events", label: "Events" },
  { href: "/ueber-mich", label: "Über mich" },
  { href: "/kontakt", label: "Kontakt" },
];
export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="space-y-6">
        {/* Error Code */}
        <h1 className="text-9xl font-bold text-pink opacity-20">404</h1>

        {/* Error Message */}
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold text-foreground">
            Seite nicht gefunden
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Die Seite, die du suchst, existiert nicht oder wurde verschoben.
            Lass uns dich zurück zu deinem Fitness-Weg bringen!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Link
            to="/"
            className="bg-pink hover:bg-pink/90 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Zur Startseite
          </Link>

          <Link
            to="/kurse"
            className="border border-pink text-pink hover:bg-pink hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Kurse entdecken
          </Link>
        </div>

        {/* Quick Navigation */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Oder besuche eine dieser Seiten:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {links.map((link, index) => (
              <React.Fragment key={link.href}>
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-pink hover:underline"
                >
                  {link.label}
                </Link>
                {index < links.length - 1 && (
                  <span className="text-muted-foreground">•</span>
                )}
              </React.Fragment>
            ))}
            {/* <Link href="/events" className="text-pink hover:underline">
              Events
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/ueber-mich" className="text-pink hover:underline">
              Über mich
            </Link>
            <span className="text-muted-foreground">•</span>
            <Link href="/kontakt" className="text-pink hover:underline">
              Kontakt
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
}
