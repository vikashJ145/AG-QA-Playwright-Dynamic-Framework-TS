export function generateEmail() {
    return `anuj${Date.now()}@gmail.com`;
}

export function generateInvalidEmail() {
    return `anuj${Date.now()}@gmail`;
}

export function generateInvalidPassword() {
    return `WrongPass${Date.now()}`;
}    