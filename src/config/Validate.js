export const ValidateForm = (email,password,name) =>{
    const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isValidPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/.test(password);

    if(!isValidEmail) return 'Enter Valid Email';
    if(!isValidPassword) return 'Enter Valid Password';
    if (name !== undefined && name.trim() === "") return 'Name cannot be empty';
    return null;
}