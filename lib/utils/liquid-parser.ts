/**
 * Simple Liquid Tag Parser
 * Transforms common Jekyll/al-folio Liquid tags into HTML/Markdown
 * accessible by the Next.js renderer.
 */

export function parseLiquid(content: string): string {
  let parsed = content;

  // Helper to parse attributes string into object
  const parseAttributes = (attributes: string): Record<string, string> => {
    const attrs: Record<string, string> = {};

    // Regex to capture key="value" or key='value'
    const attrRegex = /(\w+)=["']([^"']*)["']/g;
    let attrMatch;
    while ((attrMatch = attrRegex.exec(attributes)) !== null) {
      if (attrMatch[1]) {
        attrs[attrMatch[1]] = attrMatch[2] || '';
      }
    }
    return attrs;
  };

  // 1. Handle {% include figure.liquid ... %}
  // Example: {% include figure.liquid path="assets/img/9.jpg" title="example image" class="img-fluid rounded z-depth-1" %}
  parsed = parsed.replace(/{%\s*include\s+figure\.liquid\s+(.*?)\s*%}/g, (match, attributes) => {
    const attrs = parseAttributes(attributes);

    const src = attrs.path ? (attrs.path.startsWith('http') ? attrs.path : `/${attrs.path}`) : '';
    const alt = attrs.title || attrs.alt || 'image';
    const className = attrs.class || 'img-fluid';
    const caption = attrs.caption || attrs.title || '';
    const width = attrs.width ? `width="${attrs.width}"` : '';
    const height = attrs.height ? `height="${attrs.height}"` : '';
    const zoomable = attrs['data-zoomable'] !== undefined ? 'data-zoomable' : ''; // al-folio logic: "zoomable=true" usually

    return `
<figure>
  <img src="${src}" alt="${alt}" class="${className}" ${width} ${height} ${zoomable ? 'data-zoomable' : ''} />
  ${caption ? `<figcaption class="caption">${caption}</figcaption>` : ''}
</figure>
    `.trim();
  });

  // 2. Handle {% include audio.liquid ... %}
  parsed = parsed.replace(/{%\s*include\s+audio\.liquid\s+(.*?)\s*%}/g, (match, attributes) => {
    const attrs = parseAttributes(attributes);
    const src = attrs.path ? (attrs.path.startsWith('http') ? attrs.path : `/${attrs.path}`) : '';

    return `
<figure>
  <audio controls src="${src}">
    Your browser does not support the audio element.
  </audio>
  ${attrs.caption ? `<figcaption class="caption">${attrs.caption}</figcaption>` : ''}
</figure>
        `.trim();
  });

  // 3. Handle {% include video.liquid ... %}
  parsed = parsed.replace(/{%\s*include\s+video\.liquid\s+(.*?)\s*%}/g, (match, attributes) => {
    const attrs = parseAttributes(attributes);
    const path = attrs.path || '';
    const src = path.startsWith('http') ? path : `/${path}`;
    const ext = path.split('.').pop()?.toLowerCase();
    const isLocalVideo = ['mp4', 'webm', 'ogg'].includes(ext || '');

    const width = attrs.width ? `width="${attrs.width}"` : 'width="100%"';
    const height = attrs.height ? `height="${attrs.height}"` : 'height="auto"';
    const classes = attrs.class || 'img-fluid rounded z-depth-1';

    const controls = attrs.controls === 'true' || attrs.controls === undefined ? 'controls' : '';
    const autoplay = attrs.autoplay === 'true' ? 'autoplay' : '';
    const loop = attrs.loop === 'true' ? 'loop' : '';
    const muted = attrs.muted === 'true' ? 'muted' : '';

    if (isLocalVideo) {
      return `
<figure>
  <video src="${src}" class="${classes}" ${width} ${height} ${controls} ${autoplay} ${loop} ${muted} >
    Your browser does not support the video tag.
  </video>
  ${attrs.caption ? `<figcaption class="caption">${attrs.caption}</figcaption>` : ''}
</figure>
            `.trim();
    } else {
      // iframe fallback (YouTube, Vimeo)
      return `
<figure>
  <div class="embed-responsive embed-responsive-16by9">
    <iframe class="embed-responsive-item" src="${src}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  </div>
  ${attrs.caption ? `<figcaption class="caption">${attrs.caption}</figcaption>` : ''}
</figure>
            `.trim();
    }
  });

  // 4. Handle {% highlight lang %} ... {% endhighlight %}
  parsed = parsed.replace(
    /{%\s*highlight\s+(\w+)\s*%}([\s\S]*?){%\s*endhighlight\s*%}/g,
    (match, lang, code) => {
      return `
\`\`\`${lang}
${code.trim()}
\`\`\`
    `.trim();
    }
  );

  // 5. Handle {% raw %} ... {% endraw %}
  parsed = parsed.replace(/{%\s*raw\s*%}([\s\S]*?){%\s*endraw\s*%}/g, '$1');

  // 6. Handle {{ 'path' | relative_url }}
  // Transforms {{ '/assets/img/pic.jpg' | relative_url }} -> /assets/img/pic.jpg
  parsed = parsed.replace(/{{\s*['"](.*?)['"]\s*\|\s*relative_url\s*}}/g, '$1');

  // 7. Handle {% details Title %} ... {% enddetails %}
  parsed = parsed.replace(
    /{%\s*details\s+(.*?)\s*%}([\s\S]*?){%\s*enddetails\s*%}/g,
    (match, title, content) => {
      return `
<details>
  <summary>${title}</summary>
  ${content}
</details>
        `.trim();
    }
  );

  return parsed;
}
