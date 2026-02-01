
let countNghiemTrong = 0;
let countTrungBinh = 0;
let countNhe = 0;
let countCaiThien =0;
let countTichCuc = 0;
let total=0;
while (true) {
    let input = prompt("Có khiếu nại/ phản hồi mưới từ bạn đọc không? (có/không)")
    input = input.toLowerCase();
    while (input !== "có" && input !== "không") {
        input = prompt("Nhập không hợp lệ! Vui lòng nhập (có/ không)");
    }

    if(input === "không"){
        console.log("Kết thúc ca");
        break;
    }else{
        let userName = prompt("Nhập tên bạn đọc");
        
        while(userName.trim() === "" || !userName){
            userName = prompt("Tên nhập không hợp lệ! Vui lòng nhập lại");
        }
        console.log(userName);
        

        let userId = prompt("Nhập mã thẻ bạn đọc");
        console.log(userId);
        

        let feedBack = prompt(`Loại phản hồi (nhập số)
            1. Phàn nàn/ khiếu nại
            2. Đề xuất cải thiện
            3. Phản hồi tích cực/ khen ngợi`);
        
        feedBack = Number(feedBack);
        while(feedBack !== 1 && feedBack !==2 && feedBack !== 3){
            feedBack = Number(prompt("Lựa chọn không hợp lệ! Xin vui lòng nhập loại phản hồi từ 1-3"));
        }
        console.log(feedBack);
        

        let level = prompt(`Nhập mức độ nghiêm trọng (nhập số)
            1.Nhẹ
            2.Trung bình
            3.Nghiêm trọng`);
            level = Number(level);
        while(level !== 1 && level !==2 && level !== 3){
            level = Number(prompt("Lựa chọn không hợp lệ! Xin vui lòng nhập loại mức độ từ 1-3"));
        }
        console.log(level);
        

        let content = prompt("Nhập nội dung ngắn gọn để miêu tả");
        console.log(content);
        total++;


        if(feedBack === 1 && level === 3){
            console.log("-> lãnh đạo - Khiếu nại nghiêm trọng");
            countNghiemTrong++;
        }else if(feedBack === 1 && level === 2){
            console.log("-> Ghi nhận , sẽ xử lý trong ngày - KHiếu nại trung bình");
            countTrungBinh++;
        }else if(feedBack === 1 && level === 1){
            console.log("-> Xử lý ngay tại quầy - Khiếu nại nhẹ");
            countNhe++;
        }else if(feedBack === 2){
            console.log("-> Cảm ơn! Đề xuất đã được ghi nhận");
            countCaiThien++;
        }else if(feedBack === 3){
            console.log("->Cảm ơn bạn đã phản hồi tích cực");
            countTichCuc++;
        }else{
            console.log("Khiếu nại không có trong danh sách");
            
        }
        
    }
}

console.log(`
    Tổng số phản hồi/ khiếu nại đã xử lý: ${total};
    Số khiếu nại nghiêm trọng (mức 3) : ${countNghiemTrong}
    Số khiếu nại trung bình (mức 2): ${countTrungBinh}
    Số khiếu nại nhẹ (mức 1): ${countNhe}
    Số đề xuất cải thiện: ${countCaiThien}
    Số phản hồi tích cực: ${countTichCuc};
`);
