

let countRequiredLose = 0;
let countSuccess = 0;
let countWaiting = 0;
let totalAll =0;


while(true){
    let input = prompt("Có yêu cầu đặt mượn trước mới không? (có / không)?");
    input = input.toLowerCase();
    while(input !== "không" && input !== "có"){
        input = prompt("Nhập khôgn đúng! Vui lòng nhập (có/ không)");
    }
        if(input === "không"){
            console.log("Kết thúc ca");
            break;
        }else if(input === "có"){
            let userName = prompt("Tên bạn đọc");
            while(userName.trim() === ""){
                userName = prompt("Không được để trống!Vui lòng nhập tên");
            }


            let bookId = prompt("Mã sách muốn đặt trước");
            while(bookId.trim() === "" || !bookId){
                bookId = prompt("Không được để trống!Vui lòng nhập tên");
            }

            let bookName = prompt("Nhập tên sách");

            let date = prompt("Nhập số ngày dự kiến chờ? - (>=1)");
            date = parseInt(date);

            while(date === "" || isNaN(date) || date < 1 ){
                date = parseInt(prompt("Số ngày dự kiến chờ (>=1)! Vui lòng nhập lại"));
            }

            //Em gg dịch tiếng anh (để em vừa học code , vừa tập học từ vựng tiếng anh luôn ạ) 
            //ưu tiên
            let priority = Number(prompt(`Nhập số thứ tự từ 1 - 3 để thể hiện sự ưu tiên
                                            1. Sinh viên bình thường
                                            2. Giảng viên/ Nghiên cứu sinh
                                            3. Nhân viên thư viện/ Đặc cách`));
            while(priority !== 1 && priority !== 2 && priority !==3){
                priority = Number(prompt("Lựa chọn khong hợp lệ! Nhập lại từ (1-3)"));
            }
            totalAll++;

            if(date > 45){
                console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
                countRequiredLose++;
            }else if(priority === 3){
                console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
                countSuccess++;
            }else if(priority === 2 && date <= 30){
                console.log("Đặt trước thành công - Ưu tiên giảng viên/ nghiên cứu");
                countSuccess++;
            }else if(priority === 1 && date <= 21){
                console.log("Đặt trước thành công");
                countSuccess++;
            }else{
                console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
                countWaiting++;
            }

        }

}

console.log(`
    Tổng số yêu cầu đã xử lý: ${totalAll}
    Số yêu cầu được đặt trước thành công: ${countSuccess};
    Số yêu cầu bị từ chối: ${countRequiredLose};
    Số yêu cầu chờ xét duyệt: ${countWaiting};    
`);
