let internet = true;


// function resendOTP() {
//     let otp = "";
//     let generateOtp = setInterval(() => {
//         let digit = Math.floor(Math.random() * 10);
//         otp += digit;
//         if (otp.length == 5) {
//             clearInterval(generateOtp)
//             return otp;
//         }
//     }, 1000);

// }
// function OTPTimer() {

//     let count = 1;
//     if (internet) {
//         let interval = setInterval(() => {
//             if (count == 10) {
//                 clearInterval(interval);
//             }
//             console.log(count);
//             count++;
//         }, 1000)
//     }

// }

// OTPTimer()
// console.log(resendOTP());
// console.log("Log in with google");


function resendOTP() {
    let otp = "";
    return new Promise((resolve, reject) => {
        let generateOtp = setInterval(() => {
            let digit = Math.floor(Math.random() * 10);
            if (digit == 0) {
                reject("First letter is 0");
            }
            otp += digit;
            if (otp.length == 5) {
                clearInterval(generateOtp)
                resolve(otp);
            }
        }, 1000);
    })

}


function OTPTimer() {
    return new Promise((resolve, reject) => {
        let count = 1;
        if (internet) {
            let interval = setInterval(() => {
                if (count == 10) {
                    clearInterval(interval);
                    resolve();
                }
                console.log(count);
                count++;
            }, 1000)
        } else {
            reject("Internet Error");
        }
    })

}

async function resendOTPWithTimer() {
    await OTPTimer();
    let otp = await  resendOTP();
    console.log(`Your otp for number +914567892431 is ${otp}`)
}
resendOTPWithTimer();


