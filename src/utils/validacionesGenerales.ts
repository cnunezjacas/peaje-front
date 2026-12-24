import type { ValidationRule } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import { expRegulares } from 'utils/expresionesRegulares';

/*Validaciones*/
const rulesOnlyNumbers: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.onlyNumber.test(val) || STRINGS.onlyNumbers,
];

const rulesUppercaseAndNumber: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.uppercaseAndNumber.test(val) || STRINGS.uppercaseAndNumbers,
];

const rulesOnlyUppercase: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.onlyUppercase.test(val) || STRINGS.onlyUppercase,
];

const rulesOnlyText: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.onlyText.test(val) || STRINGS.onlyLetters,
];

const rulesFullTextAndNumber: ValidationRule[] = [
  (val) => val != '' || STRINGS.lettersAndNumbers,
  (val) => expRegulares.TextAndNumber.test(val) || STRINGS.lettersAndNumbers,
];

const rulesNoEmpty: ValidationRule[] = [(val) => val != '' || STRINGS.inputEmpty];

const rulesNickName: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.nickName.test(val) || STRINGS.nickname,
];

const rulesIP: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.ip.test(val) || STRINGS.ipFormat,
];

const rulesCardOfBank: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.cardOfBank.test(val) || STRINGS.bankCardFormat,
];

const rulesPhone: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.numberPhone.test(val) || STRINGS.phoneFormat,
];

const rulesAddress: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.onlyAddress.test(val) || STRINGS.onlyAddress,
];

const rulesEmail: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.email.test(val) || STRINGS.emailFormat,
];

const rulesNumberAndHyphen: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.numberAndHyphen.test(val) || STRINGS.numbersAndHyphen,
];

const rulesCodeThreeLettersHyphenNumbers: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) =>
    expRegulares.codeThreeLettersHyphenNumbers.test(val) || STRINGS.codeFormat,
];

const rulesExchangeRate: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => {
    const normalizedVal = val.trim().replace(',', '.');
    const isNumeric = /^\d+(?:.\d+)?$/.test(normalizedVal);

    return (isNumeric && Number(normalizedVal) >= 0) || STRINGS.positiveDecimal;
  },
];

const rulesCondorTextID: ValidationRule[] = [
  (val) => val != '' || STRINGS.inputEmpty,
  (val) => expRegulares.condorTextID.test(val) || STRINGS.condorIdFormat,
];

/*Validaciones*/

export default {
  rulesOnlyNumbers,
  rulesNoEmpty,
  rulesUppercaseAndNumber,
  rulesOnlyUppercase,
  rulesOnlyText,
  rulesFullTextAndNumber,
  rulesNickName,
  rulesIP,
  rulesCardOfBank,
  rulesPhone,
  rulesEmail,
  rulesAddress,
  rulesNumberAndHyphen,
  rulesCodeThreeLettersHyphenNumbers,
  rulesExchangeRate,
  rulesCondorTextID,
};
