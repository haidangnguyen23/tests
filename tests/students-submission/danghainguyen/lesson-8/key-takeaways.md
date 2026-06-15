# Kiến thức được học trong buổi 8
## 1. Test group/suite

### 1.1 Test describe
- Test suite = tập hợp test cases
- Test suite giúp: nhóm các test lại cho dễ quản lý
- Test suite trong Playwright

![alt text](image.png)

## 2. Hooks
- Các thời điểm chạy test:
    - Trước khi chạy
    - Trong khi chạy
    - Sau khi chạy

- Các thời điểm chạy suite:
    - Trước khi chạy
    - Trong khi chạy
    - Sau khi chạy

- Playwright: Gọi các thời điểm này là **hooks**
- Các hooks:
    - beforeAll
    - beforeEach
    - afterEach
    - afterAll

![alt text](image-1.png)

## 3. Assertion
- Assertion trong lập trình nghĩa là "khẳng định" hoặc "xác nhận".
- Assertion là một câu lệnh để kiểm tra xem một điều gì đó có đúng như mong đợi hay không.

- Tại sao cần Assertion? => Không có assertion = không biết test có thành công hay thất bại

![alt text](image-2.png)

![alt text](image-3.png)

- Web-first assertion phổ biến
    - Text & Content
    - Attributes & Properties
    - Page Assertions

![alt text](image-5.png)