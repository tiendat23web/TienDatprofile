import ScrollFloat from "../ScrollFloat";
import ScrollReveal from "../ScrollReveal";

function About() {
  return (
    <div
      id="about"
      className="w-full flex items-center justify-center flex-col mt-10 lg:mt-80"
    >
      <ScrollFloat
        containerClassName="mt-24"
        textClassName="text-white font-bold"
      >
        About
      </ScrollFloat>
      <div className=" lg:px-20 px-8 lg:mt-20 mt-8 z-2">
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
          textClassName="text-white "
        >
          Tôi là Trương Tiến Đạt, sinh viên ngành Công nghệ Thông tin tại Cao đẳng Kỹ thuật Đồng Nai (niên khóa 2023–2026), đạt loại Giỏi. Tôi đam mê lập trình web, có tư duy thẩm mỹ tốt, khả năng làm việc nhóm cao và luôn chủ động cập nhật công nghệ mới.

Mục tiêu của tôi là trở thành một Front-end Developer chuyên nghiệp đồng thời là người am hiểu sâu về phần cứng máy tính và lắp ráp PC theo từng nhu cầu chuyên biệt

 Mục tiêu

Trở thành Front-end Developer giỏi chuyên môn, có thể kết hợp giữa thiết kế giao diện đẹp và khả năng lập trình chuẩn SEO, responsive. Song song đó, hướng đến việc trở thành chuyên gia tư vấn lắp ráp máy tính theo từng mục đích sử dụng.

Sở thích

Tôi yêu thích lập trình giao diện web, tìm hiểu các công nghệ Front-end hiện đại và xây dựng trải nghiệm người dùng trực quan. Ngoài ra, tôi đam mê phần cứng máy tính, thường xuyên theo dõi cấu hình và tự tay lắp ráp, tối ưu các bộ PC theo nhu cầu sử dụng khác nhau.
        </ScrollReveal>
      </div>
    </div>
  );
}

export default About;
