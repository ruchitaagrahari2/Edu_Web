
        function enroll(course) {
            alert('Thank you for enrolling in ' + course + '!');
        }

        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('formMsg').textContent = "Thank you for contacting us! We'll get back to you soon.";
            this.reset();
        });
    