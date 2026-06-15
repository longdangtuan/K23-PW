1. Test group/suite:

   test.describe('<tên suite>', async () => {
   test('test1', async ({ page }) => {
   // code ...
   });

test('test 2', async ({ page }) => {
// code ...
});
})

2. Test hooks

- Các thời điểm chạy test
- Các thời điểm chạy suite
- Các hook:

  beforeAll

  beforeEach

  afterEach

  afterAll

3. Assertion:

Các loại assertion:

● Generic Assertions (từ thư viện expect)

○ expect(giá trị) = (giá trị)

● Web-first Assertions (auto-waiting)

○ expect(phần tử) có giá trị
