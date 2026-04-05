function fetchModel(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.send();

    xhr.onreadystatechange = () => {
      if (xhr.readyState !== 4) return;
      if (xhr.status === 200) {
        resolve({ data: JSON.parse(xhr.responseText) });
      } else {
        reject(new Error(`Lỗi gọi API: ${xhr.status}`));
      }
    };
  });
}
export default fetchModel;
