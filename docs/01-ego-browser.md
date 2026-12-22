# ego-browser 页面 API 备忘（实测可用集）

`ego-browser nodejs < script.mjs` 会在一个 ESM 环境里求值脚本，全局提供 `useTaskSpace` / `createTaskSpace` / `Page` 等。

## 可用

| 调用 | 说明 |
| :--- | :--- |
| `const t = await useTaskSpace("name")` | 打开已存在的 task space；不存在会抛 |
| `await createTaskSpace("name")` | 新建（两者组合即「取不到就建」） |
| `t.page("p1")` | 取页面 |
| `p.goto(url)` | 导航 |
| `p.evaluate(fn, arg)` | 页面内执行，**只能传一个可 JSON 序列化的参数** |
| `p.click('text=Next lesson')` | 文本/选择器点击（Playwright 风格） |
| `p.waitForEvent("download", {timeout})` | 下载事件 |
| `dl.saveAs(path)` | 保存下载 |

## 不可用（踩过）

| 写法 | 报错 |
| :--- | :--- |
| `p.locator(...)` | `p.locator is not a function` |
| `p.newPage(url)` | `task.newPage does not accept arguments` |
| `process.env.X` | 恒为 `undefined`（env 被剥离） |
| 回调里调外部函数 | `ReferenceError: <fn> is not defined` |

## 四个高频陷阱

1. **Rise/SCORM 一次只挂一题**：答完必须等反馈出现，再点 `NEXT`；最后一题按钮是 `FINISH`（不是 NEXT）。
2. **滚动要用 CDP 鼠标滚轮**：打在 `.page-wrap` 上，`window.scrollTo` 对这类容器无效。
3. **文件上传只能 `setInputFiles('input[type=file]', [abs])`**：YouTube Studio 里 `waitForFileChooser` 抓不到。
4. **合成点击对 `<span>` 型 CTA 无效**：需要「文本选择器 → 坐标兜底」两级；坐标兜底前必须 `scrollIntoView` 再 `getBoundingClientRect`。

## 文本选择器优先级（实测有效顺序）

```js
['text=Retake quiz','text=Take quiz','text=Start quiz','text=Start','text=Begin']
['button:has-text("Next question")','button:has-text("Next")','button:has-text("Continue")']
['button:has-text("Submit")','button:has-text("See results")','button:has-text("Finish")']
```

不要点 `Next lesson` 之类的页脚导航，容易跳到别的集合页（实测跳到过 `/collections/k-12`）。
