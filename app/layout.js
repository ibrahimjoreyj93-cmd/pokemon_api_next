import "./globals.css";

export const metadata = {
  title: "Pokémon",
  description: "Liste des 100 premiers Pokémon",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}