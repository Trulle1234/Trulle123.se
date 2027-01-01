export function localize(part: Map<string, string[]>, id: string, slug: string): string {
    return part.get(id)?.[slug === "en" ? 0 : 1] ?? id;
}

export const pageLinks: Map<string, Array<string>> = new Map([
    ["home", ["Home", "Hem"]],
    ["about", ["About", "Om"]],
    ["projects", ["Projects", "Projekt"]],
    ["blog", ["Blog", "Blogg"]],
    ["contact", ["Contact", "Kontakt"]],

]);

export const redirect: Map<string, Array<string>> = new Map([
    ["header", ["Trulle123.se", "Trulle123.se"]],
    ["header-tagline", ["Redirecting to", "Omdirigerar till"]],
]);

export const home: Map<string, Array<string>> = new Map([
    ["header", ["Wello, I'm Trulle123", "Hallå, jag är Trulle123"]],
    ["text-p1", ["I'm a", "Jag är en"]],
    ["text-p2", 
        ["-year-old from Sweden who likes coding and photography.",
        "-åring från Sverige som gillar programmering och fotografi."]],
    ["copy", ["My 88x31, Click to copy:", "Min 88x31, Klicka för att kopiera:"]],
    ["copied", ["HTML copied!", "HTML kopierad!"]]
]);

export const about: Map<string, Array<string>> = new Map([
    ["header", ["About me", "Om mig"]],
    ["text", 
[`I started coding, if you can even call it that, with [https://scratch.mit.edu/](Scratch) at a young age. At 12, I began with "real" coding in the form of Python.
.
I'm currently into gamedev with [https://godotengine.org/](Godot) <img src="/godot-spin.gif" alt="Godot spin emoji" class="godot-emoji"/>. As well as trying to improve my webdev skills.
.
I am also a member of [https://hackclub.com/](Hack Club) and have attended three hackathons they organized, [https://shipwrecked.hackclub.com/](Shipwrecked), [https://midnight.hackclub.com/](Midnight) and [https://horizons.hackclub.com/](Horizons Europa). 
.
My GitHub: [https://github.com/Trulle1234](@Trulle123)
.
---
~/Last updated: 2026-09-06/~`,

`Jag började programmera, om man ens kan kalla det programmering, i [https://scratch.mit.edu/](Scratch) vid ung ålder. När jag var 12 började jag med "riktig" programmering i form av Python.
.
Just nu håller jag på med gamedev med [https://godotengine.org/](Godot) <img src="/godot-spin.gif" alt="Godot spin emoji" class="godot-emoji"/>. Jag försöker även bli bättre på webdev.
.
Jag är också medlem i [https://hackclub.com/](Hack Club) och har varit på två hackathons de organiserade, [https://shipwrecked.hackclub.com/](Shipwrecked), [https://midnight.hackclub.com/](Midnight) och [https://horizons.hackclub.com/](Horizons Europa).
.
Min GitHub: [https://github.com/Trulle1234](@Trulle123)
.
---
~/Senast uppdaterad: 2026-09-06/~`]],
]);

export const projects: Map<string, Array<string>> = new Map([
    ["header", ["My projects", "Mina projekt"]],
    ["markleft-desc",
        ["A Markdown-like markup language with added features and adjusted syntax. It's used for much of this site.",
        "Ett Markdown liknande markup språk med tillagda funktioner och justerad syntax. Det används för en stor del av denna hemsida."]],
    ["crackly-desc",
        ["Crackly is a font I made by taking photos on my trip to Thailand. The text was then cut out and made into a font.",
        "Crackly är ett typsnitt jag gjorde genom att ta foton på mina resa till Thailand. Sen klippte jag ut texten och satte ihopp det till ett typsnitt."]],
    ["gd-terminal-desc", 
        ["A simple little termianal made with Godot. It has a custom shell built with GDScript.",
        "En simpel liten terminal skapad med Godot. Den har en egen shell gjord med GDScript."]],
    ["trulle123.se-desc",
        ["My personal website and portfolio, the website you're on right now! Made with SvelteKit.",
        "Min personliga hemsida och portfolio, hemsidan du är på just nu! Gjord med SvelteKit."]],
    ["snowy-circuit-desc",
        ["A platformer made in Godot. You play as a little computer guy jumping through a snowy landscape.",
        "En platformer gjord i Godot. Man spelar som en liten dator som hoppar genom ett snötäckt landskap."]],
    ["gd-browser-desc",
        ["A stupid browser made with Godot. It does not support JS or CSS and works best with simple websites.",
        "En dum browser gjord med Godot. Den stödjer inte JS eller CSS och funkar best med simpla hemsidor."]],
    ["basisk-desc",
        ["BASISK is a Swedish programming language with syntax partially inspired by BASIC.",
        "BASISK är ett svenskt programmeringsspråk med syntax som är delvis inspirerat av BASIC."]],
    ["see", 
        ['See <a href="https://search.shymike.dev/?q=user%3ATrulle1234" target="_blank">Otter</a> and <a href="https://github.com/Trulle1234" target="_blank">GitHub</a> for more of my projects.',
        'Se <a href="https://search.shymike.dev/?q=user%3ATrulle1234" target="_blank">Otter</a> och <a href="https://github.com/Trulle1234" target="_blank">GitHub</a> för fler av mina projekt.']],
    ["updated", ["Last updated: 2026-12-31", "Senast uppdaterad: 2026-12-31"]]
]);

export const contact: Map<string, Array<string>> = new Map([
    ["header", ["Contact me", "Kontakta mig"]],
    ["text",
[`- [https://signal.me/#eu/goDTGAVNqTIa1Yp642VrlH39yCAPhoC5XPB82hrltCBDYclhJNVC75y-sMeKiPUd](Signal) - %trulle123.15%
- [https://hackclub.enterprise.slack.com/team/U07904YUJ6A](Hack Club Slack) - %@Trulle123%
.
---
~/Last updated: 2026-09-06/~`,
`- [https://signal.me/#eu/goDTGAVNqTIa1Yp642VrlH39yCAPhoC5XPB82hrltCBDYclhJNVC75y-sMeKiPUd](Signal) - %trulle123.15%
- [https://hackclub.enterprise.slack.com/team/U07904YUJ6A](Hack Club Slack) - %@Trulle123%
.
---
~/Senast uppdaterad: 2026-09-06/~`,]],
]);

export const blog: Map<string, Array<string>> = new Map([
    ["header", ["My blog", "Min blogg"]],
    ["sv-notice", ["", "Bloggen är endast tillgänglig på engelska."]],
    ["no-found", ["No posts found.", "Inga inlägg hittades."]]
]);