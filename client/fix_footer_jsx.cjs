const fs = require('fs');
const path = require('path');

const footerPath = path.join(__dirname, 'src', 'components', 'Footer.jsx');
let content = fs.readFileSync(footerPath, 'utf8');

// Replace class with className
content = content.replace(/class=/g, 'className=');

// Fix SVG attributes
content = content.replace(/stroke-linecap/g, 'strokeLinecap');
content = content.replace(/stroke-linejoin/g, 'strokeLinejoin');
content = content.replace(/fill-rule/g, 'fillRule');
content = content.replace(/clip-rule/g, 'clipRule');
content = content.replace(/stroke-width/g, 'strokeWidth');

// Let's add the imports back at the top if they don't exist
if (!content.includes("import { Link } from 'react-router-dom'")) {
    content = content.replace(
        "import React from 'react'",
        "import React from 'react'\nimport { Link } from 'react-router-dom'\nimport logoDark from '../assets/img/logo/logo-dark.svg'\nimport playStore from '../assets/img/logo/play.svg'\nimport appStore from '../assets/img/logo/appstore.svg'"
    );
}

// Fix images
content = content.replace(/src="assets\/img\/logo\/logo-dark\.svg"/g, 'src={logoDark}');
content = content.replace(/src="assets\/img\/logo\/play\.svg"/g, 'src={playStore}');
content = content.replace(/src="assets\/img\/logo\/appstore\.svg"/g, 'src={appStore}');

// Fix HTML comments
content = content.replace(/<!--(.*?)-->/g, '{/* $1 */}');

// Let's replace internal hrefs with Link tags
// Find all <a href="xxx.html" ...> ... </a>
// For safety, let's use a regex to replace <a href="xxx.html" with <Link to="xxx"
content = content.replace(/<a\s+href="([^"]+\.html)"/g, (match, href) => {
    let to = "/" + href.replace('.html', '');
    if (to === "/index") to = "/";
    return `<Link to="${to}"`;
});

// Currently we changed `<a href="page.html"` to `<Link to="/page"`.
// We need to replace their closing </a> with </Link>.
// Since it's nested JSX we can't just regex </a> simply, except maybe we can just replace ALL `</a>` with `</Link>` and ALL `<a ` with `<Link `? No, external links like `href="http://"` are kept as `<a>`.
// Wait, in React, we can just let `a` tags be if we really want to preserve 100% design and just avoid errors.
// BUT the user plan says: Use Link for internal navigation to avoid page reloads.
// Let's read the index.html template and see if there are any <a tags left that are NOT .html links.
// In the Footer, there are social links:
// <a href="http://" class="footer-social-link" target="_blank" rel="noopener noreferrer">...</a>
// If we only convert the `.html` ones, we have a mismatch of closing tags.
// Let's do this: process characters one by one or just use `cheerio`? We don't have cheerio.
// Let's just use simple regex for the whole block of <a>...</a> if it doesn't contain nested <a>.
// An <a> tag in HTML doesn't contain another <a> tag.
// So we can do:
content = content.replace(/<a\s+href="([^"]+\.html)"([\s\S]*?)<\/a>/g, (match, href, inner) => {
    let to = "/" + href.replace('.html', '');
    if (to === "/index") to = "/";
    return `<Link to="${to}"${inner}</Link>`;
});

fs.writeFileSync(footerPath, content, 'utf8');
console.log("Footer fixed!");
