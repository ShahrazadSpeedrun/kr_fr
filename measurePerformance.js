import puppeteer from "puppeteer";

const pages = [
  { name: "Home", url: "/" , selector: "#home" },
  { name: "Login", url: "/login", selector: "#login" },
  { name: "Signup", url: "/signup", selector: "#signup" },
  { name: "Post", url: "/post/1", selector: "#post" },
  { name: "Create", url: "/create", selector: "#create" },
];

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  for (const p of pages) {
    const url = `http://localhost:5173${p.url}`;
    await page.goto(url, { waitUntil: "networkidle0" });

    const perfTiming = JSON.parse(
      await page.evaluate(() => JSON.stringify(window.performance.timing))
    );

    const start = perfTiming.navigationStart;
    const fcp = await page.evaluate(() => {
      const [entry] = performance.getEntriesByType("paint").filter(e => e.name === "first-contentful-paint");
      return entry ? entry.startTime : 0;
    });

    const compStart = Date.now();
    await page.waitForSelector(p.selector); 
    const compMount = Date.now() - compStart;

    const tti = await page.evaluate(() => performance.timing.domInteractive - performance.timing.navigationStart);

    console.log(`\nPage: ${p.name}`);
    console.log(`FCP: ${fcp.toFixed(2)} ms`);
    console.log(`TTI: ${tti} ms`);
    console.log(`Component mount time: ${compMount} ms`);
  }

  await browser.close();
})();
