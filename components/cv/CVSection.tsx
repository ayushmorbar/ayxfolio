/**
 * CV Section Component
 * Displays a single section of the CV
 * Handles the complex nested structure from al-folio's cv.yml
 */

import type { CVSection } from '@/lib/content/cv';

interface CVSectionProps {
  section: CVSection;
}

// Helper type for the complex description items
type DescriptionItem = string | { title: string; contents: string[] };

// Helper to render description items (can be string or nested object)
function renderDescriptionItem(item: DescriptionItem, index: number) {
  if (typeof item === 'string') {
    return <li key={index} dangerouslySetInnerHTML={{ __html: item }} />;
  }
  if (item && typeof item === 'object' && 'title' in item) {
    return (
      <li key={index}>
        <strong dangerouslySetInnerHTML={{ __html: item.title }} />
        {item.contents && Array.isArray(item.contents) && (
          <ul>
            {item.contents.map((subItem, subIndex) => (
              <li key={subIndex} dangerouslySetInnerHTML={{ __html: subItem }} />
            ))}
          </ul>
        )}
      </li>
    );
  }
  return null;
}

function TimeTableEntry({ entry }: { entry: Record<string, unknown> }) {
  const title = entry.title as string | undefined;
  const institution = entry.institution as string | undefined;
  const year = entry.year as string | undefined;
  const description = entry.description as DescriptionItem[] | undefined;
  const items = entry.items as string[] | undefined;
  const name = entry.name as string | undefined;
  const value = entry.value as string | undefined;
  const links = entry.links as Array<{ name?: string; link: string }> | undefined;

  return (
    <tr className="border-b border-gray-50 dark:border-gray-700/50 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/20 transition-colors">
      <td className="w-32 py-4 pl-6 align-top text-right pr-6 border-r border-gray-100 dark:border-gray-700 md:w-48">
        {year && (
          <span className="inline-block px-2 py-1 text-xs font-bold text-gray-500 bg-gray-100 dark:bg-gray-700 dark:text-gray-300 rounded mb-1">
            {year}
          </span>
        )}
        {name && <div className="font-bold text-gray-900 dark:text-gray-100">{name}</div>}
      </td>
      <td className="py-4 pr-6 pl-6 align-top">
        {title && (
          <strong
            className="block text-gray-900 dark:text-gray-100 mb-1"
            dangerouslySetInnerHTML={{ __html: title }}
          />
        )}
        {value && (
          <span
            className="text-gray-700 dark:text-gray-300"
            dangerouslySetInnerHTML={{ __html: value }}
          />
        )}
        {institution && (
          <span className="text-gray-600 dark:text-gray-400 italic block mb-1">
            at {institution}
          </span>
        )}

        {description && Array.isArray(description) && description.length > 0 && (
          <ul className="list-disc pl-5 my-2 space-y-1 text-gray-600 dark:text-gray-300 text-sm">
            {description.map((item, index) => renderDescriptionItem(item, index))}
          </ul>
        )}
        {items && Array.isArray(items) && items.length > 0 && (
          <ul className="list-disc pl-5 my-2 space-y-1 text-gray-600 dark:text-gray-300 text-sm">
            {items.map((item, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        )}
        {/* Links for Map/TimeTable */}
        {links && Array.isArray(links) && (
          <div className="flex flex-wrap gap-2 mt-2">
            {links.map((link, i) => (
              <a
                key={i}
                href={link.link}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-orange-color dark:hover:text-orange-color transition-colors"
              >
                {link.name || 'doc'}
              </a>
            ))}
          </div>
        )}
      </td>
    </tr>
  );
}

function ListEntry({ entry }: { entry: Record<string, unknown> }) {
  const title = entry.title as string | undefined;
  const year = entry.year as string | undefined;
  const description = entry.description as string | undefined;
  const items = entry.items as string[] | undefined;

  // Handle simple string entries
  if (typeof entry === 'string') {
    return (
      <li
        className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors text-gray-700 dark:text-gray-300"
        dangerouslySetInnerHTML={{ __html: entry }}
      />
    );
  }

  return (
    <li className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
      <div className="flex justify-between items-baseline mb-1">
        {title && (
          <strong
            className="text-gray-900 dark:text-gray-100"
            dangerouslySetInnerHTML={{ __html: title }}
          />
        )}
        {year && (
          <span className="text-xs font-mono text-gray-500 dark:text-gray-400 ml-2 whitespace-nowrap">
            {year}
          </span>
        )}
      </div>
      {description && (
        <p
          className="text-gray-600 dark:text-gray-300 text-sm mb-2"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
      {items && Array.isArray(items) && (
        <ul className="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-300 text-sm">
          {items.map((item, index) => (
            <li key={index} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function CVSectionComponent({ section }: CVSectionProps) {
  const { title, type, contents } = section;

  if (!contents || !Array.isArray(contents)) {
    return (
      <div className="mb-12 scroll-mt-24">
        <span className="invisible block relative -top-24" id={title} />
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm mb-6 p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">{title}</h3>
          <p className="text-gray-500 dark:text-gray-400">No content available for this section.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-12 scroll-mt-24 group">
      <span className="invisible block relative -top-24" id={title} />
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-shadow hover:shadow-md">
        <h3 className="text-xl md:text-2xl font-bold bg-gray-50 dark:bg-gray-700/50 p-6 border-b border-gray-100 dark:border-gray-700 text-gray-900 dark:text-gray-100 flex items-center">
          {title}
        </h3>
        <div className="p-0">
          {(type === 'time_table' || type === 'map') && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody>
                  {contents.map((entry, index) => (
                    <TimeTableEntry key={index} entry={entry as Record<string, unknown>} />
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {type === 'list' && (
            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              {contents.map((entry, index) => {
                if (typeof entry === 'string') {
                  return (
                    <li
                      key={index}
                      className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors text-gray-700 dark:text-gray-300"
                      dangerouslySetInnerHTML={{ __html: entry }}
                    />
                  );
                }
                return <ListEntry key={index} entry={entry as Record<string, unknown>} />;
              })}
            </ul>
          )}

          {type === 'nested_list' && (
            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              {contents.map((entry, index) => {
                const entryObj = entry as Record<string, unknown>;
                const entryTitle = entryObj.title as string | undefined;
                const entryItems = entryObj.items as string[] | undefined;
                return (
                  <li
                    key={index}
                    className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
                  >
                    {entryTitle && (
                      <strong
                        className="block mb-2 text-gray-900 dark:text-gray-100"
                        dangerouslySetInnerHTML={{ __html: entryTitle }}
                      />
                    )}
                    {entryItems && Array.isArray(entryItems) && (
                      <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                        {entryItems.map((item, subIndex) => (
                          <li key={subIndex} dangerouslySetInnerHTML={{ __html: item }} />
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {/* list_groups: Two-column category layout with icons (skills, certifications, etc.) */}
          {type === 'list_groups' && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              {contents.map((group, index) => {
                const groupObj = group as Record<string, unknown>;
                const icon = groupObj.icon as string | undefined;
                const category = groupObj.category as string | undefined;
                const items = groupObj.items as
                  | Array<{
                      name?: string;
                      level?: string;
                      school?: string;
                      time?: string;
                      link?: string;
                      linkname?: string;
                    }>
                  | undefined;

                return (
                  <div key={index} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-100 dark:border-gray-700">
                      {icon && (
                        <div className="text-orange-color text-xl w-8 text-center">
                          <i className={icon} />
                        </div>
                      )}
                      <strong className="text-lg text-gray-900 dark:text-gray-100">
                        {category}
                      </strong>
                    </div>

                    <div className="space-y-3 pl-2">
                      {items &&
                        items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-sm"
                          >
                            <div className="font-medium text-gray-800 dark:text-gray-200">
                              {item.name}
                            </div>

                            <div className="flex flex-wrap gap-x-2 gap-y-1 items-baseline text-xs text-gray-500 dark:text-gray-400">
                              {item.level && <span className="italic">{item.level}</span>}
                              {item.school && (
                                <span>
                                  {item.school}
                                  {item.time && (
                                    <span className="ml-1 opacity-75">({item.time})</span>
                                  )}
                                </span>
                              )}
                              {item.link && (
                                <a
                                  href={item.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="px-2 py-0.5 rounded border border-gray-200 dark:border-gray-600 hover:border-orange-color dark:hover:border-orange-color text-gray-600 dark:text-gray-400 hover:text-orange-color dark:hover:text-orange-color transition-colors"
                                >
                                  {item.linkname || 'DOC'}
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
