const BASE_URL = "/api"
//@ts-ignore
export const getKeyInfo = (key: string): Promise<any> => {
    return new Promise(async resolve => {

        await fetch(BASE_URL + "/keyinfo", {
            method: "POST",
            body: JSON.stringify({
                key
            }),
            //@ts-ignore
            headers: {
                "Content-Type": "application/json",
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 400) {
                    resolve({
                        error: "Invalid key"
                    })
                    return
                }

                resolve(await res!.json())
            })
    })
}

export const getKeys = () => {
    return new Promise(async resolve => {
        const secret = localStorage.getItem("secret");

        let req = await fetch(BASE_URL + "/admin/keys", {
            method: 'GET',
            //@ts-ignore
            headers: {
                authorization: secret
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 401) {
                    resolve({
                        error: "Unauthorized"
                    })
                    return
                }
                let json = await res!.json()
                resolve(json)
            })
    })
}

export const login = (secret: string) => {
    return new Promise(async resolve => {
        let req = await fetch(BASE_URL + "/admin/login", {
            method: 'POST',
            headers: {
                "Content-type": "application/json",
                authorization: secret
            }
        })

        if (req.status === 200) {
            localStorage.setItem("secret", secret)
            resolve(true)
        }
        else resolve(false)
    })
}

export const createKey = (key: string, endsIn: number, lifetime: boolean, name: string, note: string) => {
    return new Promise(async resolve => {
        const secret = localStorage.getItem("secret");

        await fetch(BASE_URL + "/create", {
            method: 'POST',
            body: JSON.stringify({
                _id: key,
                endsIn,
                lifetime,
                hwid: null,
                used: false,
                ip: null,
                name,
                note
            }),
            //@ts-ignore
            headers: {
                "Content-Type": "application/json",
                authorization: secret
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 401) {
                    resolve({
                        error: "Unauthorized"
                    })
                    return
                    //@ts-ignore
                } else if (res.status === 409) {
                    resolve({
                        error: (await res!.json()).message
                    })
                    return
                }

                resolve(await res!.json())
            })
    })
}

export const deleteKey = (key: string) => {
    return new Promise(async resolve => {
        const secret = localStorage.getItem("secret");

        let req = await fetch(BASE_URL + "/deletekey", {
            method: 'POST',
            body: JSON.stringify({
                key
            }),
            //@ts-ignore
            headers: {
                "Content-Type": "application/json",
                authorization: secret
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 401) {
                    resolve({
                        error: "Unauthorized"
                    })
                    return
                    // @ts-ignore
                } else if (res.status === 400) {
                    resolve({
                        error: (await res!.json()).message
                    })
                    return
                }

                resolve(await res!.json())
            })
    })
}

export const resetHwid = (key: string) => {
    return new Promise(async resolve => {
        const secret = localStorage.getItem("secret");

        let req = await fetch(BASE_URL + "/resethwid", {
            method: 'POST',
            body: JSON.stringify({
                key
            }),
            //@ts-ignore
            headers: {
                "Content-Type": "application/json",
                authorization: secret
            }
        }).catch(err => resolve({
            error: err.message
        }))
            .then(async res => {
                //@ts-ignore
                if (res.status === 401) {
                    resolve({
                        error: "Unauthorized"
                    })
                    return
                    // @ts-ignore
                } else if (res.status === 400) {
                    resolve({
                        error: (await res!.json()).message
                    })
                    return
                }

                resolve(await res!.json())
            })
    })
}