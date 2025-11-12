// 1. On submit the form, the JavaScript should check all the fields should not be empty or not selected.
// 2. The email field should accept only text which should be email format
// 3. The PIC size should not be more than 100 KB

const registrationForm = document.getElementById("registration-form")

function getSelectedGender(genderOptions) {
    for (let i = 0; i < genderOptions.length; i++) {
        if (genderOptions[i].checked) {
            return genderOptions[i].id
        }
    }
    return null;
}

registrationForm.onsubmit = function (e) {
    e.preventDefault()

    const formData = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
        confirmPassword: document.getElementById("confirmPassword").value,
        gender: getSelectedGender(document.getElementsByName("gender")),
        course: document.getElementById("course").value,
        profile: document.getElementById("profile").files[0]
    }

    try {
        emptyValidation(formData)
        validateEmail(formData.email)
        validateFileSize(formData.profile)
        validatePasswords(formData.password, formData.confirmPassword)

        alert("You have been registered successfully!")
    } catch (error) {
        alert(error.message)
    }
}

function emptyValidation(formData) {
    if (!formData.fullName) throw new Error("Full name should not be empty.")
    if (!formData.email) throw new Error("Email should not be empty.")
    if (!formData.username) throw new Error("Username should not be empty.")
    if (!formData.password) throw new Error("Password should not be empty.")
    if (!formData.confirmPassword) throw new Error("Confirm Password should not be empty.")
    if (!formData.gender) throw new Error("Gender should be selected.")
    if (!formData.course) throw new Error("Course should be selected.")
    if (!formData.profile) throw new Error("Kindly upload a profile picture.")
}

function validateEmail(email) {
    const emailRegex = /^([a-zA-Z0-9_.\-])+@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    if (!emailRegex.test(email)) throw new Error("Invalid Email address")
}

function validateFileSize(file) {
    if ((file.size / 1000) > 100) throw new Error("The file size cannot exceed 100KB")
}

function validatePasswords(password, confirmPassword) {
    if (password !== confirmPassword) throw new Error("The passwords do not match")
}