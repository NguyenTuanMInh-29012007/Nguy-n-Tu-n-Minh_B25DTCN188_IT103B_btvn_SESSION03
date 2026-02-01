// Xây dựng chức năng đăng nhập

let password = "";
let count = 0;

let flag = false;

do{
    password = prompt("Nhập mật khẩu");

    if(password !== "admin123"){
        count++;

        if(count === 3){
            alert("Tài khoản đã bị khóa");
        }
    }else{
        alert("Đăng nhập thành công");
        //Gán lại trạng thái đăng nhập thành công = true
        flag = true;
    }
}while(count < 3 && password !== "admin123");

if(flag){//gán cho nó đang true
    

    let choice;
    let totalBook;
    let totalPrice = 0;
// Nhập sách vào kho

    do{
        choice = +prompt("Vui lòng nhập lựa chọn: ");
        switch (choice) {
            case 1:
                totalBook = prompt("Nhập số lượng sách");
                //Nhập giá cho từng cuốn sách
                for(let i=0 ; i < totalBook ; i++){
                    //Lấy giá tiền của sách
                    let price = prompt(`Nhập giá tiền của cuốn sách ${i+1}`);
                    price = Number(price);
                    if(price <= 0 || isNaN(price)){
                        alert(`Giá tiền của sách thứ ${i} không hợp lệ`);
                        continue;
                    }
                    //tính tổng giá tiền của các cuốn sách
                    totalPrice += price; 
                }
                alert(`Tổng tiền của lô sách: ${totalPrice}`);


                break;
            case 2:
                for(let i = 1 ; i<= 3; i++){
                    for(let j=1; j<= 5; j++){
                        if(i===2 && j===3){
                            console.log("Đang sửa chữa");
                            continue;
                        }
                        console.log(`Khu vực ${i} - kệ ${j}`);                      
                    }
                }
                
                break;
            case 3:
                alert("Kêt thúc chương trình.")
                break;
        
            default:
                console.log("Nhập sai lựa chọn");                
                break;
        }
    }while(choice !== 3);
}