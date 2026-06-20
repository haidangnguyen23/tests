# Buổi 10: TypeScript, Class extends & Page Object Model

## 1. Nội dung đã học trước buổi này

Trước khi học Page Object Model, mình đã học qua các phần nền tảng trong Playwright:

- Khởi tạo repository/project.
- Tạo file test, thường là file `*.spec.ts`.
- Viết test theo cách trực tiếp/ban đầu:
  - `page.goto('...')`
  - `page.locator(...).click()`
  - `page.locator(...).fill()`
  - `page.locator(...).check()`
- Dùng hooks để gom nhóm các hành động lặp lại:
  - `beforeAll`, `beforeEach`
  - `afterAll`, `afterEach`

Hooks giúp giảm lặp trong cùng một file test, nhưng nếu nhiều test case nằm ở nhiều file khác nhau thì vẫn có thể bị lặp code. Ví dụ module authentication có các file/case riêng:

- Login
- Registration
- Forgot password

Các case này có thể cùng dùng một số bước như vào trang login, nhập username/password, click button..., nhưng vì nằm ở nhiều file khác nhau nên không thể chỉ dựa vào hooks trong một file để tái sử dụng hoàn toàn. Đây là lý do cần tách logic dùng chung ra ngoài, ví dụ bằng constant, helper function, fixture hoặc Page Object Model.

---

## 2. Cách giảm lặp code bằng constant

Một cách đơn giản để giảm lặp là tạo file constant, ví dụ:

```ts
// constants.ts
export const DOMAIN = 'https://example.com';
export const LOGIN_PATH = '/login';
```

Sau đó import vào các file test:

```ts
import { DOMAIN, LOGIN_PATH } from './constants';

await page.goto(`${DOMAIN}${LOGIN_PATH}`);
```

Ưu điểm:

- Chỉ cần sửa giá trị ở một nơi.
- Tránh hard-code domain/path ở nhiều file test.

Nhược điểm:

- Nếu project lớn, file constant có thể bị phình to và khó tổ chức.
- Không phải logic nào cũng phù hợp để đưa vào constant.
- Constant chỉ giải quyết được dữ liệu dùng chung, không giải quyết triệt để việc lặp các hành động như login, logout, fill form...

---

## 3. TypeScript và JavaScript

### 3.1. TypeScript là gì?

TypeScript là **superset của JavaScript**, tức là TypeScript mở rộng JavaScript bằng cách thêm hệ thống kiểu dữ liệu và một số tính năng hỗ trợ viết code rõ ràng, dễ đọc, dễ maintain hơn.

JavaScript khá “dễ dãi”, nên có nhiều lỗi chỉ xuất hiện khi chạy chương trình. TypeScript “khó tính” hơn vì có thể phát hiện nhiều lỗi ngay trong lúc viết code hoặc lúc compile.

Ví dụ:

```ts
let age: number = 20;
age = 'Xin chào'; // Lỗi: không thể gán string cho biến kiểu number
```

### 3.2. Vì sao dùng TypeScript?

Trong automation test, maintain code thường quan trọng hơn việc chỉ viết code cho chạy được. Có thể hiểu đơn giản:

- Code ban đầu chỉ là một phần.
- Phần lớn thời gian sẽ dành cho sửa, đọc, mở rộng và bảo trì test.

TypeScript giúp maintain tốt hơn vì:

- Có hệ thống kiểu dữ liệu.
- Phát hiện lỗi sớm.
- IDE gợi ý code tốt hơn.
- Code rõ ràng hơn khi làm việc theo team.
- Hỗ trợ `type`, `interface`, class, OOP, generic...

### 3.3. TypeScript chạy như thế nào?

Code TypeScript thường cần được biên dịch hoặc xử lý thành JavaScript trước khi chạy.

Với file TypeScript độc lập:

```bash
npm install -D typescript
npx tsc <file_path>
node <compiled_file_path>
```

Hoặc chạy trực tiếp bằng `tsx`:

```bash
npx tsx <file_path>
```

Với Playwright test file, thông thường có thể chạy:

```bash
npx playwright test
```

## 4. Define type trong TypeScript

Trong TypeScript, có thể định nghĩa kiểu dữ liệu thông qua `type` hoặc `interface`. Việc định nghĩa kiểu dữ liệu giúp code rõ ràng, dễ đọc và dễ maintain hơn.

### 4.1. Dùng `type`

```ts
type User = {
  name: string;
  age: number;
};

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

### 4.2. Dùng `interface`

```ts
interface User {
  name: string;
  age: number;
}

const user1: User = {
  name: 'Phong',
  age: 18,
};
```

Điểm cần nhớ ở mức cơ bản:

- `type` có dấu `=`.
- `interface` không có dấu `=`.
- Cả hai đều có thể dùng để mô tả cấu trúc object.

---

## 5. Class trong TypeScript

Class dùng để mô hình hóa một đối tượng. Một class thường có:

- **Properties**: các thuộc tính/đặc điểm của đối tượng.
- **Methods**: các hành động/hành vi mà đối tượng có thể thực hiện.

Ví dụ class `Student`:

```ts
class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  introduce(): string {
    return `My name is ${this.name}, I am ${this.age} years old.`;
  }
}

const student1 = new Student('Phong', 18);
console.log(student1.name);
console.log(student1.introduce());
```

Lợi ích của class:

- Gom properties và methods vào cùng một nơi.
- Khi khởi tạo object, code gọn hơn.
- Dễ tái sử dụng và mở rộng.
- Phù hợp để áp dụng Page Object Model.

---

## 6. Extends trong TypeScript

`extends` là cơ chế kế thừa. Một class con có thể kế thừa properties và methods từ class cha.

Điểm cần nhớ:

- `extends` dùng để kế thừa từ class khác.
- `super()` dùng để gọi constructor của class cha.
- Class con có thể dùng lại method của class cha và thêm property/method riêng.

---

## 8. Page Object Model (POM)

### 8.1. POM là gì?

Page Object Model là một design pattern giúp tổ chức code automation test sạch hơn, dễ đọc hơn và dễ maintain hơn.

Hiểu đơn giản:

> Mỗi page là một class.  
> Trong class đó có properties đại diện cho các thành phần trên page và methods đại diện cho các hành động có thể làm trên page.

Ví dụ với trang login:

Properties có thể là:

- Logo
- Username input
- Password input
- Remember me checkbox
- Login button
- Error message
- Forgot password link

Methods có thể là:

- `gotoLoginPage()`
- `fillUsername()`
- `fillPassword()`
- `clickRememberMe()`
- `clickLoginButton()`
- `login()`
- `getErrorMessage()`

Lưu ý: method nên bắt đầu bằng động từ để thể hiện hành động.

### 8.2. Vì sao cần POM?

Nếu không dùng POM, test thường bị trộn lẫn:

- Locator
- Test data
- Logic thao tác UI
- Assertion

Ví dụ nhiều test cùng lặp lại:

```ts
await page.goto('https://example.com/login');
await page.fill('#username', 'admin');
await page.fill('#password', 'password123');
await page.click('button[type="submit"]');
```

Nhược điểm:

- Locator bị lặp lại ở nhiều nơi.
- Nếu UI thay đổi, phải sửa nhiều file test.
- Code dài và khó đọc.
- Khó tái sử dụng.
- Khó maintain khi số lượng test tăng.

Khi dùng POM, locator và hành động được gom vào một class, test case sẽ ngắn và dễ đọc hơn.

---

## 9. Ví dụ POM với Playwright

### 9.1. File `LoginPage.ts`

### 9.2. File test dùng POM

Lợi ích:

- Test case ngắn hơn.
- Dễ đọc hơn vì test thể hiện flow nghiệp vụ.
- Locator tập trung trong Page Object.
- Nếu UI thay đổi, thường chỉ cần sửa trong Page Object.
- Có thể tái sử dụng các method như `login()` ở nhiều test khác nhau.

---

## 10. Tiêu chuẩn của POM

Không có một chuẩn POM duy nhất đúng cho tất cả project. Cách viết POM phụ thuộc vào:

- Framework đang dùng.
- Ngôn ngữ lập trình.
- Quy ước của team/author.
- Sở thích và kinh nghiệm.
- Độ phức tạp của hệ thống.

Core concept cần nhớ:

- Mỗi page là một class.
- Mỗi class có properties và methods riêng.
- Properties thường đại diện cho thành phần trên page.
- Methods đại diện cho hành động trên page.
- Method nên bắt đầu bằng động từ.
- Nên ưu tiên locator dễ đọc, dễ maintain.

---

## 11. Các kiểu POM có thể gặp

Trong thực tế có nhiều cách tổ chức POM, ví dụ:

- **POM extends**: page con kế thừa từ page cha/base page.
- **POM component**: tách các component dùng chung như header, footer, sidebar, modal thành class riêng.
- **POM return other POM**: một action trên page hiện tại dẫn đến page khác và method trả về object của page mới.
- **POM factory**: dùng factory để khởi tạo hoặc quản lý nhiều page object.

Ở buổi này, phần trọng tâm là class, extends và cách áp dụng vào POM.

---

## 12. Locator trong POM

Trong Playwright, nên ưu tiên các locator dễ đọc và bền vững như:

```ts
page.getByRole('button', { name: 'Log In' });
page.getByLabel('Username or Email Address');
page.getByTestId('login-button');
page.locator('#username');
```

Không nên lạm dụng XPath nếu có lựa chọn tốt hơn, vì XPath thường:

- Dài hơn.
- Khó đọc hơn.
- Dễ bị ảnh hưởng khi cấu trúc HTML thay đổi.

Trong POM, có thể lưu `Locator` object thay vì chỉ lưu selector string:

```ts
readonly loginButton: Locator;

constructor(page: Page) {
  this.loginButton = page.getByRole('button', { name: 'Log In' });
}
```

Cách này giúp method thao tác gọn hơn:

```ts
async clickLoginButton(): Promise<void> {
  await this.loginButton.click();
}
```

---

## 13. Key takeaways

- TypeScript là superset của JavaScript.
- TypeScript giúp code rõ ràng hơn, dễ maintain hơn và phát hiện lỗi sớm hơn.
- Có thể định nghĩa kiểu dữ liệu bằng `type` hoặc `interface`.
- Class dùng để gom properties và methods vào cùng một đối tượng.
- `extends` giúp class con kế thừa properties/methods từ class cha.
- `super()` dùng để gọi constructor của class cha.
- Page Object Model là design pattern giúp automation test sạch hơn, dễ đọc hơn và dễ bảo trì hơn.
- Core concept của POM: mỗi page là một class, có properties và methods riêng.
- POM giúp giảm lặp locator, tăng khả năng tái sử dụng và giảm công sửa khi UI thay đổi.
- Không có một chuẩn POM duy nhất; cách viết POM tùy framework, ngôn ngữ, team và kinh nghiệm.
- Trong Playwright, nên ưu tiên Locator hoặc selector dễ maintain thay vì lạm dụng XPath string.