/**
 * Getting base64 data for image preview
 *
 * @param {*} data - file data
 * @returns a promise
 */
export const encodeImageFileAsURL = (data) => {
  return new Promise((resolve, reject) => {
    let file = data.files[0];
    let reader = new FileReader();
    reader.onloadend = function () {
      resolve(reader.result);
    };
    reader.readAsDataURL(file);
  });
};

/**
 * Check if string is number
 *
 * @param {string} value - value to be checke
 * @returns boolean
 */

export const checkIfNumber = (value, code) => {
  if (code && !(code >= 65 && code <= 90)) {
    //if got keycode, check
    return true;
  } else {
    //else check on value
    var reg = /^\d+$/;
    return reg.test(value);
  }
};
