const otp_text = document.querySelector("#otp_text")
const otp_btn = document.querySelector("#otp_btn")
const otp1 = document.querySelector("#otp1")
const otp2 = document.querySelector("#otp2")
const otp3 = document.querySelector("#otp3")
const otp4 = document.querySelector("#otp4")
const submit_btn = document.querySelector("#submit_btn")
const output_text = document.querySelector("#output_text")

let generateotp = ""

otp_btn.addEventListener("click",()=>{
    generateotp = Math.floor(1000+Math.random()*9000).toString()
    otp_text.value = generateotp
    otp_btn.textContent = "Refresh OTP"
})
 const otpInputs = [otp1,otp2,otp3,otp4]

 otpInputs.forEach((input,index)=>{
    input.addEventListener("input",()=>{
        if(input.value.length == 1 && index < otpInputs.length-1 ){
            otpInputs[index+1].focus()
        }
    })

    input.addEventListener("keydown",(e)=>{
        if(e.key==="Backspace" && input.value===""&&index>0){
            otpInputs[index-1].focus()
        }
    })
})

submit_btn.addEventListener("click",(e)=>{
e.preventDefault()
const entredotp = otp1.value + otp2.value + otp3.value + otp4.value
if(entredotp === generateotp){
   output_text.textContent = "✅ OTP Verified Sucessfully"
   output_text.style.color="green"

}
else{
     output_text.textContent = "❌ Invalid OTP. Try again!"
     output_text.style.color="red"
}
})