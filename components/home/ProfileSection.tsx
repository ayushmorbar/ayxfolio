import { siteConfig } from '@/lib/config/site';
import Image from 'next/image';

export function ProfileSection() {
  return (
    <>
      <header className="mb-10 text-center sm:text-left">
        <h1 className="text-4xl md:text-5xl font-light mb-2">
          <span className="font-bold">{siteConfig.firstName}</span>{' '}
          {siteConfig.middleName && `${siteConfig.middleName} `}
          {siteConfig.lastName}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          <span className="hover:text-orange-color transition-colors cursor-default">
            Affiliations
          </span>
          . Address. Contacts. Motto. Etc.
        </p>
      </header>

      <article className="prose dark:prose-invert max-w-none clearfix">
        {/* Profile Section */}
        <div className="w-full sm:w-[30%] sm:float-right sm:ml-6 mb-6">
          <figure className="mb-2">
            <picture>
              <Image
                src="/img/prof_pic.jpg"
                alt={`${siteConfig.firstName} ${siteConfig.lastName}`}
                width={180}
                height={180}
                className="w-full max-w-[180px] mx-auto sm:max-w-full h-auto rounded shadow-md hover:shadow-lg transition-shadow duration-300"
                priority
              />
            </picture>
          </figure>
          <div className="text-center sm:text-right text-sm text-gray-600 dark:text-gray-400 font-mono space-y-1">
            <p>555 your office number</p>
            <p>123 your address street</p>
            <p>Your City, State 12345</p>
          </div>
        </div>

        <div className="text-gray-800 dark:text-gray-200">
          <p className="mb-4">
            Write your biography here. Tell the world about yourself. Link to your favorite{' '}
            <a
              href="http://reddit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-color hover:underline"
            >
              subreddit
            </a>
            . You can put a picture in, too. The code is already in, just name your picture{' '}
            <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5 text-sm">
              prof_pic.jpg
            </code>{' '}
            and put it in the{' '}
            <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5 text-sm">
              public/img/
            </code>{' '}
            folder.
          </p>

          <p className="mb-4">
            Put your address / P.O. box / other info right below your picture. You can also disable
            any of these elements by editing the site configuration. Edit{' '}
            <code className="bg-gray-100 dark:bg-gray-800 rounded px-1 py-0.5 text-sm">
              content/_bibliography/papers.bib
            </code>{' '}
            and the publications page will render your publications automatically.
          </p>

          <p className="mb-4">
            Link to your social media connections, too. This theme is set up to use{' '}
            <a
              href="https://fontawesome.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-color hover:underline"
            >
              Font Awesome icons
            </a>{' '}
            and{' '}
            <a
              href="https://jpswalsh.github.io/academicons/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-color hover:underline"
            >
              Academicons
            </a>
            , like the ones below. Add your social links in the site configuration.
          </p>
        </div>

        {/* Social Icons */}
        <div className="text-center mt-8 mb-8">
          <div className="flex justify-center flex-wrap gap-6 text-4xl mb-4">
            <a
              href="/cv"
              title="CV"
              className="text-gray-600 dark:text-gray-300 hover:text-orange-color transition-transform hover:scale-110 duration-200"
            >
              <i className="fa-solid fa-file-lines" />
            </a>
            {siteConfig.socials.email && (
              <a
                href={`mailto:${siteConfig.socials.email}`}
                title="Email"
                className="text-gray-600 dark:text-gray-300 hover:text-orange-color transition-transform hover:scale-110 duration-200"
              >
                <i className="fa-solid fa-envelope" />
              </a>
            )}
            {siteConfig.socials.rss && (
              <a
                href="/feed.xml"
                title="RSS Feed"
                className="text-gray-600 dark:text-gray-300 hover:text-orange-color transition-transform hover:scale-110 duration-200"
              >
                <i className="fa-solid fa-rss" />
              </a>
            )}
            {siteConfig.socials.github && (
              <a
                href={`https://github.com/${siteConfig.socials.github}`}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                className="text-gray-600 dark:text-gray-300 hover:text-orange-color transition-transform hover:scale-110 duration-200"
              >
                <i className="fa-brands fa-github" />
              </a>
            )}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            You can even add a little note about which of these is the best way to reach you.
          </div>
        </div>
      </article>
    </>
  );
}
