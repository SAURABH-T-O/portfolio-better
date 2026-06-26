const aboutText = `Hi, I'm Saurabh, a Computer Science undergraduate with a strong interest in software development and problem solving. I enjoy building responsive web applications and continuously improving my skills in the MERN stack.

Alongside web development, I actively practice Data Structures and Algorithms, having solved over 700 coding problems across competitive programming platforms. I enjoy tackling challenging problems, learning new technologies, and building projects that strengthen my understanding of real-world development.

I'm currently focused on becoming a skilled full-stack developer and am looking for opportunities to contribute, learn, and grow as a software engineer.
`;

const typingElement = document.getElementById("typing-text");
let index = 0;

function typeWriter() {
    if (index < aboutText.length) {
        typingElement.textContent += aboutText.charAt(index);
        index++;
        setTimeout(typeWriter, 28);
    }
}

window.addEventListener("load", () => {
    typeWriter();
});

const sections = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

sections.forEach((section) => {
    observer.observe(section);
});

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        const target = document.querySelector(link.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

document.getElementById("year").textContent = new Date().getFullYear();