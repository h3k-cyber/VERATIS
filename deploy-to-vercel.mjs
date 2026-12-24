// Deploy VERATIS to Vercel using ego-browser
const task = await useTaskSpace("deploy-veratis");
const page = task.page("p1");

// Navigate to Next.js project template on Vercel
await page.goto("https://vercel.com/new");

// Fill the git repository URL with the GitHub repo
await page.fill('input[name="git-url"]', 'https://github.com/veratis-platform/veratis');

// Click the Deploy button
await page.click('button:has-text("Continue")');

console.log("Deployment initiated");
console.log(await page.snapshot());

await task.finish({ keep: [] });