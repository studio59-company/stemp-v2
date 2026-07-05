const statusEl=document.getElementById('status');
if(localStorage.getItem('STORE_01')){
 statusEl.textContent='✅ STORE_01 획득';
 statusEl.className='ok';
}
document.getElementById('start').onclick=()=>{
 const qr=new Html5Qrcode("reader");
 qr.start(
 {facingMode:"environment"},
 {fps:10,qrbox:250},
 txt=>{
   if(txt==="STORE_01"){
      localStorage.setItem("STORE_01","1");
      statusEl.textContent="🎉 STORE_01 획득!";
      statusEl.className="ok";
      alert("스탬프 획득!");
      qr.stop();
   }else{
      alert("테스트 QR이 아닙니다.");
   }
 },
 err=>{}
 ).catch(e=>alert("카메라 실행 실패: "+e));
};