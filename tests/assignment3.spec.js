import{test,expect} from '@playwright/test';

//Just for my practice I did the below test
test('EventHub SignUp', async ({ page }) => {
    await page.goto('/login');
    await (page.getByRole('link', { name: 'Register' })).click();

    await expect(page.getByPlaceholder('Repeat your password')).toBeVisible();

    await page.getByPlaceholder('you@email.com').fill('sd@gmail.com');
    await page.locator('#register-password').fill('Abcdefgh@11');
    await page.getByPlaceholder('Repeat your password').fill('Abcdefgh@11');
    await page.getByRole('button', { name: 'Create Account' }).click();


    await page.pause();
});

//assignmeent 3
test.only('EventHub LogIn',async({browser})=>
{
    //1.Sign in and open the Events page from Browse Events.
    const context= await browser.newContext();
    const page= await context.newPage();

    //Confirm the Upcoming Events heading is visible in login page
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await expect(page.getByRole('heading', { name: 'QA Summit' })).toBeVisible();
    const heading= await page.getByRole('heading', { name: 'QA Summit' }).textContent();
    console.log(heading);
   
    //login to eventhub
    await page.getByPlaceholder('you@email.com').fill('sd@gmail.com');
    await page.getByLabel('Password').fill('Abcdefgh@11');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.getByRole('heading', { name: 'Discover & Book' })).toBeVisible();

    //Navigate to the Events page 
    await page.getByTestId('nav-events').click();

    //2.Confirm the Upcoming Events heading is visible in event page
    await expect(page.getByRole('heading', { name: 'Upcoming Events' })).toBeVisible();

    //3.Use several locator strategies on the filter area: search for World, choose category Conference, and choose city Hyderabad.
    await page.getByPlaceholder('Search events, venues…').fill('World');
    await page.getByRole('combobox').filter({ hasText: 'All Categories' }).selectOption('Conference');
    await page.getByRole('combobox').filter({ hasText: 'All Cities' }).selectOption('Hyderabad');

    //4.Work with the visible event cards: confirm at least one card matches, narrow to the card that shows World Tech Summit, and confirm exactly one match.
    const eventCards =   page.getByTestId('event-card');
    await expect(eventCards.filter({ hasText: 'World Tech Summit' })).toBeVisible();
    await expect(eventCards).toHaveCount(1);

    //5.From that matching card, capture the event title, price text, and seats text.
    const eventittle=  eventCards.filter({ hasText: 'World Tech Summit' });
    const price=  eventittle.getByAltText('$ 1,500');
    const seat= eventittle.getByAltText('8 seats left!');

    //6.confirm the title is World Tech Summit, the price text contains $, and the available seat count parsed from the seats text is greater than 0.
    /* need help
    await expect(eventittle.toContainText('World Tech Summit'));
    await expect(price.toContainText('$'));
    await expect(seat.toContainText('seats left!'));*/

    //7.From inside that same card only, open Book Now
    await eventittle.getByTestId('book-now-btn').click();

    //8.Confirm the detail page URL contains /events/, the main heading matches the stored title, and the price section matches the stored price text.
    /* need help
    const currenturl= page.url();
    expect(currenturl).toContain('/events/');
    await expect(page.getByRole('heading', { name: 'World Tech Summit' })).to*/

   //9.Return to the Events list, clear filters back to all categories and cities, and confirm at least three cards are visible.
    await page.getByTestId('nav-events').click();
    const eventCards1 =   page.getByTestId('event-card');
    await expect(eventCards1).toHaveCount(3);

    //10.Compare the first, second, and last card titles: all must be non-empty, and the first and last titles must differ.
    /* need help*/


   // await page.pause();

});