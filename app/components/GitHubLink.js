const REPO_URL = 'https://github.com/Nschaub65/nextjs_hw.git';

export default function GitHubLink() {
  return (
    <p className="github-link">
      The code for this project is on GitHub:{' '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        {REPO_URL}
      </a>
      . For my final project, I&apos;m interested in a better version of GoodReads.
      I&apos;d like my project to showcase it by removing the unecessary clutter inside GoodReads and making the app in general cleaner, smoother, and more intuitive.
    </p>
  );
}
