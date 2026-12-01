import assert from "node:assert";
import { Builder, Browser, By, Key } from "selenium-webdriver";

async function main() {
	const driver = await new Builder()
		.forBrowser(Browser.CHROME) // Bisa diganti dengan Browser.EDGE, Browser.FIREFOX, dll.
		.build();

	try {
		await driver.get("https://www.wikipedia.org");

		const searchBar = await driver.findElement(By.css("#searchInput"));
		await searchBar.sendKeys("minecraft", Key.ENTER);

		await driver.sleep(2000);

		const title = await driver.getCurrentUrl();
		assert.ok(title.includes("Minecraft"));
		console.log(title);

		console.log("Success!");

		await driver.sleep(2000);
	} finally {
		await driver.quit();
	}
}

main().catch(console.error);
