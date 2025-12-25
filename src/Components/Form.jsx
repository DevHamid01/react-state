import React from 'react'

const Form = () => {
    function signUp(formData) {
        const email = formData.get("email")
        const password = formData.get("password")
        console.log("Email:", email)
        console.log("Password:", password)
    }
  return (
    <form action={signUp}>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" />
        <button type="submit">Submit</button>
    </form>
  )
}

export default Form