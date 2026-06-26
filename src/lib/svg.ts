/** Prepare brand SVG markup for inline use on light backgrounds and in duplicated marquees. */
export function prepareInlineSvg(svg: string, idSuffix: string): string {
  let result = svg.replace(/\s(width|height)=["'][^"']*["']/g, "");

  const ids = [...result.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
  for (const id of new Set(ids)) {
    const nextId = `${id}-${idSuffix}`;
    result = result.replaceAll(`id="${id}"`, `id="${nextId}"`);
    result = result.replaceAll(`id='${id}'`, `id='${nextId}'`);
    result = result.replaceAll(`url(#${id})`, `url(#${nextId})`);
  }

  // Wordmarks meant for dark backgrounds are invisible on light themes.
  result = result
    .replace(/fill=["']white["']/gi, 'fill="currentColor"')
    .replace(/fill=["']#fff["']/gi, 'fill="currentColor"')
    .replace(/fill=["']#ffffff["']/gi, 'fill="currentColor"')
    .replace(/style=["']fill:\s*#fff;?["']/gi, 'fill="currentColor"')
    .replace(/style=["']fill:\s*#ffffff;?["']/gi, 'fill="currentColor"')
    .replace(/style=["']fill:\s*#fff([^"']*)["']/gi, 'fill="currentColor"');

  return result;
}
