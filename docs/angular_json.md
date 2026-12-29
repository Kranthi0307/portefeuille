# `angular.json` file

- By default, the build configuration has the following:
  ```
  "assets": [
    "src/assets"
  ]
  ```
  This configuration bundles all media files into the final build's `src/assets` directory. However, the resulting browser URL is not particularly clean, which is `https://www.kranthi.com/src/assets/files/Resume.pdf`.

- To customise the browser URL:
  ```
  "assets": [
    "src/assets",
    {
      "glob": "**/*",
      "input": "src/assets/files",
      "output": "my-files"
    }
  ]
  ```
  In addition to the previous configuration, all files inside `src/assets/files` is put into `my-files`. This results in a cleaner browser URL, which is `https://www.kranthi.com/my-files/Resume.pdf`.

---
