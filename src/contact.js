function createContactPage(content) {

    const contactContainer = document.createElement("div");
    contactContainer.classList.add("contact-container");

    const contactInfo = document.createElement("div");
    contactInfo.classList.add("contact-info");
    
    const openingHours = document.createElement("div");
    openingHours.classList.add("opening-hours");

    contactContainer.append(contactInfo, openingHours);

    content.append(contactContainer);

    const headingOne = document.createElement("h1");
    headingOne.textContent = "Contact Us";
    contactInfo.append(headingOne);

    const details = [
        "Address: Bishkek, Kyrgyzstan",
        "Phone: +996 555 123 456",
        "Email: restaurant@example.com"
    ];

    details.forEach(detail => {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;
        contactInfo.append(paragraph);
    });

    const headingSecond = document.createElement("h2");
    headingSecond.textContent = "Opening Hours";
    openingHours.append(headingSecond);

    const hours = [
        "Monday – Friday: 09:00–22:00",
        "Saturday – Sunday: 10:00–23:00"
    ];

    hours.forEach(hour => {
        const paragraph = document.createElement("p");
        paragraph.textContent = hour;
        openingHours.append(paragraph);
    });

}
export default createContactPage;

