import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  ScrollView,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import QRCodeSVG from 'react-native-qrcode-svg';

type Language = 'English' | 'Telugu' | 'Hindi';
type Step = 'welcome' | 'language' | 'symptom' | 'medicine' | 'checkout' | 'confirmation';

const languages: Language[] = ['English', 'Telugu', 'Hindi'];
const medicineImages = {
  Paracetamol: require('./assets/Paracetamol.jpg'),
  Ibuprofen: require('./assets/Ibuprofen.jpg'),
  Cetirizine: require('./assets/Cetirizine.jpg'),
  Dextromethorphan: require('./assets/Dextromethorphan.jpg'),
  Aspirin: require('./assets/Aspirin.jpg'),
  Acetaminophen: require('./assets/Acetaminophen.jpg'),
  Omeprazole: require('./assets/Omeprazole.jpg'),
  Antacid: require('./assets/Antacid.jpg'),
};

type Symptom = 'Fever' | 'Cold' | 'Headache' | 'Stomachache' | 'ConsultPhysician';
type MedicineInfo = {
  name: string;
  usage: string;
  amount: string;
  price: string;
  image?: any;
};

type CartItem = {
  medicine: MedicineInfo;
  quantity: number;
};

const medicinesData: Record<Symptom, MedicineInfo[]> = {
  Fever: [
    {
      name: 'Paracetamol',
      usage: 'Pain reliever and fever reducer',
      amount: '500 mg every 6 hours',
      price: '₹70',
      image: medicineImages.Paracetamol,
    },
    {
      name: 'Ibuprofen',
      usage: 'Reduces inflammation and pain',
      amount: '400 mg every 8 hours',
      price: '₹80',
      image: medicineImages.Ibuprofen,
    },
  ],
  Cold: [
    {
      name: 'Cetirizine',
      usage: 'Relieves allergy symptoms',
      amount: '10 mg once daily',
      price: '₹30',
      image: medicineImages.Cetirizine,
    },
    {
      name: 'Dextromethorphan',
      usage: 'Cough suppressant',
      amount: '20 mg every 4 hours',
      price: '₹140',
      image: medicineImages.Dextromethorphan,
    },
  ],
  Headache: [
    {
      name: 'Aspirin',
      usage: 'Pain relief and anti-inflammatory',
      amount: '325 mg every 4-6 hours',
      price: '₹100',
      image: medicineImages.Aspirin,
    },
    {
      name: 'Acetaminophen',
      usage: 'Relieves pain and reduces fever',
      amount: '500 mg every 6 hours',
      price: '₹170',
      image: medicineImages.Acetaminophen,
    },
  ],
  Stomachache: [
    {
      name: 'Omeprazole',
      usage: 'Reduces stomach acid',
      amount: '20 mg once daily',
      price: '₹120',
      image: medicineImages.Omeprazole,
    },
    {
      name: 'Antacid',
      usage: 'Neutralizes stomach acid',
      amount: '1-2 tablets as needed',
      price: '₹130',
      image: medicineImages.Antacid,
    },
  ],
  ConsultPhysician: [],
};

const translations: Record<
  Language,
  Record<
    | 'welcome'
    | 'getStarted'
    | 'selectLanguage'
    | 'selectSymptom'
    | 'selectMedicines'
    | 'cartTitle'
    | 'totalPrice'
    | 'proceedToPayment'
    | 'patientInfo'
    | 'patientName'
    | 'mobileNumber'
    | 'orderSummary'
    | 'subtotal'
    | 'tax'
    | 'total'
    | 'selectPayment'
    | 'placeOrder'
    | 'orderPlaced'
    | 'paymentSuccessful'
    | 'transactionId'
    | 'showQR'
    | 'instructionsTitle'
    | 'instruction1'
    | 'instruction2'
    | 'instruction3'
    | 'startOver'
    | 'back'
    | 'checkout'
    | 'consultPhysicianOption'
    | 'consultPhysicianMessage'
    | 'proceed'
    | 'clearCart'
    | 'prescriptionId',
    string
  >
> = {
  English: {
    welcome: 'Welcome to Pharma Shield App',
    getStarted: 'Get Started',
    selectLanguage: 'Select Language',
    selectSymptom: 'Select Your Symptom',
    selectMedicines: 'Select Medicines',
    cartTitle: 'Cart',
    totalPrice: 'Total',
    proceedToPayment: 'Checkout',
    patientInfo: 'Patient Information',
    patientName: 'Patient Name',
    mobileNumber: 'Mobile Number',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal',
    tax: 'Tax (18%)',
    total: 'Total',
    selectPayment: 'Select Payment Mode',
    placeOrder: 'Place Order',
    orderPlaced: 'Order Placed',
    paymentSuccessful: 'Your payment via',
    transactionId: 'Transaction ID:',
    showQR: 'Show this QR code at the smart dispenser for medicine pickup.',
    instructionsTitle: 'Instructions',
    instruction1: '• Present this QR code at any smart dispenser',
    instruction2: '• Keep prescription ID safe for future reference',
    instruction3: '• Contact support if you face any issues',
    startOver: 'Start Over',
    back: '‹ Back',
    checkout: 'Checkout',
    consultPhysicianOption: 'Consult Physician',
    consultPhysicianMessage: 'Please contact your physician for appropriate guidance.',
    proceed: 'Proceed',
    clearCart: 'Clear Cart',
    prescriptionId: 'Prescription ID:',
  },
  Telugu: {
    welcome: 'మెడిసిన్ యాప్ కు స్వాగతం',
    getStarted: 'మొదటి అడుగు',
    selectLanguage: 'భాష ఎంచుకోండి',
    selectSymptom: 'మీ లక్షణాలను ఎంచుకోండి',
    selectMedicines: 'మందులు ఎంచుకోండి',
    cartTitle: 'కార్ట్',
    totalPrice: 'మొత్తం',
    proceedToPayment: 'చెక్కౌట్',
    patientInfo: 'రోగి సమాచారం',
    patientName: 'రోగి పేరు',
    mobileNumber: 'మొబైల్ నంబర్',
    orderSummary: 'ఆర్దర్ సారాంశం',
    subtotal: 'మొత్తం',
    tax: 'పన్ను (18%)',
    total: 'మొత్తం',
    selectPayment: 'చెల్లింపు విధానం ఎంచుకోండి',
    placeOrder: 'ఆర్దర్ చేయండి',
    orderPlaced: 'ఆర్దర్ పెట్టబడింది',
    paymentSuccessful: 'మీ చెల్లింపు',
    transactionId: 'లావాదేవి ID:',
    showQR: 'మెడిసిన్ చూసుకోవడానికి ఈ QR కోడ్ చూపించండి.',
    instructionsTitle: 'సూత్రాలు',
    instruction1: '• ఈ QR కోడ్ ని స్మార్ట్ డిస్పెన్సర్ వద్ద చూపించండి',
    instruction2: '• భవిష్యత్ కోసం ప్రిస్క్రిప్షన్ ID భద్రపరచండి',
    instruction3: '• సమస్యలు ఉంటే సహాయం సంప్రదించండి',
    startOver: 'మళ్లీ ప్రారంభించండి',
    back: '‹ వెనికి',
    checkout: 'చెక్కౌట్',
    consultPhysicianOption: 'వైద్యుడిని సంప్రదించండి',
    consultPhysicianMessage: 'దయచేసి సరైన మార్గదర్శకత్వానికి మీ వైద్యుని సంప్రదించండి.',
    proceed: 'ముందుకు పోవు',
    clearCart: 'కార్ట్ క్లియర్ చేయండి',
    prescriptionId: 'ప్రిస్క్రిప్షన్ ID:',
  },
  Hindi: {
    welcome: 'मेडिसिन ऐप में आपका स्वागत है',
    getStarted: 'शुरू करें',
    selectLanguage: 'भाषा चुनें',
    selectSymptom: 'अपने लक्षण चुनें',
    selectMedicines: 'दवाइयां चुनें',
    cartTitle: 'कार्ट',
    totalPrice: 'कुल',
    proceedToPayment: 'चेकआउट',
    patientInfo: 'रोगी जानकारी',
    patientName: 'रोगी का नाम',
    mobileNumber: 'मोबाइल नंबर',
    orderSummary: 'आर्डर सारांश',
    subtotal: 'उपयोग',
    tax: 'कर (18%)',
    total: 'कुल',
    selectPayment: 'भुगतान विधि चुनें',
    placeOrder: 'आर्डर करें',
    orderPlaced: 'आर्डर लग गया',
    paymentSuccessful: 'आपका भुगतान',
    transactionId: 'लेन-देन ID:',
    showQR: 'स्मार्ट डिस्पेंसर पर दवा लेने के लिए इस QR कोड को दिखाएं।',
    instructionsTitle: 'निर्देश',
    instruction1: '• इस QR कोड को स्मार्ट डिस्पेंसर पर दिखाएं',
    instruction2: '• भविष्य के लिए प्रिस्क्रिप्शन ID सुरक्षित रखें',
    instruction3: '• समस्या होने पर सहायता लें',
    startOver: 'शुरू से करें',
    back: '‹ पीछे',
    checkout: 'चेकआउट',
    consultPhysicianOption: 'कंसल्ट फ़िज़ीशियन',
    consultPhysicianMessage: 'कृपया उचित मार्गदर्शन के लिए अपने चिकित्सक से संपर्क करें।',
    proceed: 'आगे बढ़ें',
    clearCart: 'कार्ट साफ करें',
    prescriptionId: 'प्रिस्क्रिप्शन ID:',
  },
};

const App = () => {
  const [step, setStep] = useState<Step>('welcome');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('English');
  const [selectedSymptom, setSelectedSymptom] = useState<Symptom>('Fever');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedPaymentMode, setSelectedPaymentMode] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [prescriptionId, setPrescriptionId] = useState('');
  const t = translations[selectedLanguage];
  const medicines = medicinesData[selectedSymptom];

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + parseFloat(item.medicine.price.replace('₹', '').trim()) * item.quantity,
    0
  );
  const tax = subtotal * 0.18;
  const total = subtotal + tax;

  const transactionIdGenerator = () => 'TXN' + Date.now();
  const prescriptionIdGenerator = () => 'PRESC' + Date.now();

  const toggleMedicineInCart = (med: MedicineInfo) => {
    const index = cart.findIndex((item) => item.medicine.name === med.name);
    if (index === -1) {
      setCart([...cart, { medicine: med, quantity: 1 }]);
    } else {
      setCart(cart.filter((item) => item.medicine.name !== med.name));
    }
  };

  const incrementQuantity = (med: MedicineInfo) => {
    const index = cart.findIndex((item) => item.medicine.name === med.name);
    if (index !== -1) {
      const updated = [...cart];
      updated[index].quantity += 1;
      setCart(updated);
    }
  };

  const decrementQuantity = (med: MedicineInfo) => {
    const index = cart.findIndex((item) => item.medicine.name === med.name);
    if (index !== -1) {
      const updated = [...cart];
      if (updated[index].quantity > 1) {
        updated[index].quantity -= 1;
        setCart(updated);
      } else {
        setCart(cart.filter((item) => item.medicine.name !== med.name));
      }
    }
  };

  const getQuantity = (med: MedicineInfo) => {
    const item = cart.find((i) => i.medicine.name === med.name);
    return item ? item.quantity : 0;
  };

  const clearCart = () => setCart([]);

  const handleProceedFromSymptom = () => {
    if (selectedSymptom === 'ConsultPhysician') {
      const prescId = prescriptionIdGenerator();
      setPrescriptionId(prescId);
      setTransactionId('');
      setOrderPlaced(false);
      setCart([]);
      setStep('confirmation');
      return;
    }
    setStep('medicine');
  };

  const placeOrder = () => {
    if (!patientName.trim() || !mobileNumber.trim() || !selectedPaymentMode) {
      Alert.alert(t.back, t.instruction3);
      return;
    }
    const txnId = transactionIdGenerator();
    setTransactionId(txnId);
    setOrderPlaced(true);
    setStep('confirmation');
    Alert.alert(
      t.orderPlaced,
      `${t.transactionId} ${txnId}\n${t.paymentSuccessful} ${selectedPaymentMode} ₹${total.toFixed(2)}`
    );
  };

  const OptionCard = ({
    label,
    isSelected,
    onPress,
  }: {
    label: string;
    isSelected: boolean;
    onPress: () => void;
  }) => (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.cardText, isSelected && styles.cardSelectedText]}>{label}</Text>
    </TouchableOpacity>
  );

  const goBack = () => {
    switch (step) {
      case 'language':
        setStep('welcome');
        break;
      case 'symptom':
        setStep('language');
        break;
      case 'medicine':
        setStep('symptom');
        break;
      case 'checkout':
        setStep(selectedSymptom === 'ConsultPhysician' ? 'symptom' : 'medicine');
        break;
      case 'confirmation':
        if (orderPlaced) {
          setStep('checkout');
        } else {
          setStep('symptom');
          setPrescriptionId('');
        }
        break;
    }
  };

  const symptomLabels: Record<Symptom, string> = {
    Fever: 'Fever',
    Cold: 'Cold',
    Headache: 'Headache',
    Stomachache: 'Stomachache',
    ConsultPhysician: t.consultPhysicianOption,
  };

  const prescriptionDetails =
    selectedSymptom === 'ConsultPhysician'
      ? `Patient Name: ${patientName}\nMobile: ${mobileNumber}\nLanguage: ${selectedLanguage}\nSymptom: ${selectedSymptom}\n${t.prescriptionId} ${prescriptionId}`
      : `Patient Name: ${patientName}\nMobile: ${mobileNumber}\nLanguage: ${selectedLanguage}\nSymptom: ${selectedSymptom}\nMedicines: ${cart
          .map((i) => `${i.medicine.name} (x${i.quantity})`)
          .join(', ')}\nTransaction ID: ${transactionId}\nTotal: ₹${total.toFixed(2)}`;

  return (
    <ImageBackground
      source={require('./assets/background.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {step !== 'welcome' && (
            <TouchableOpacity onPress={goBack} style={styles.backButton}>
              <Text style={styles.backButtonText}>{t.back}</Text>
            </TouchableOpacity>
          )}

          {step === 'welcome' && (
            <View style={styles.centered}>
              <Text style={styles.title}>{t.welcome}</Text>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setStep('language')}
              >
                <Text style={styles.buttonText}>{t.getStarted}</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 'language' && (
            <>
              <Text style={styles.title}>{t.selectLanguage}</Text>
              <ScrollView contentContainerStyle={styles.optionsContainer}>
                {languages.map((lang) => (
                  <OptionCard
                    key={lang}
                    label={lang}
                    isSelected={selectedLanguage === lang}
                    onPress={() => setSelectedLanguage(lang)}
                  />
                ))}
              </ScrollView>
              <TouchableOpacity
                style={styles.button}
                onPress={() => setStep('symptom')}
              >
                <Text style={styles.buttonText}>{t.proceed}</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 'symptom' && (
            <>
              <Text style={styles.title}>{t.selectSymptom}</Text>
              <ScrollView contentContainerStyle={styles.optionsContainer}>
                {Object.keys(medicinesData).map((symptom) => (
                  <OptionCard
                    key={symptom}
                    label={symptomLabels[symptom as Symptom]}
                    isSelected={selectedSymptom === symptom}
                    onPress={() => setSelectedSymptom(symptom as Symptom)}
                  />
                ))}
              </ScrollView>
              <TouchableOpacity
                style={styles.button}
                onPress={handleProceedFromSymptom}
              >
                <Text style={styles.buttonText}>{t.proceed}</Text>
              </TouchableOpacity>
            </>
          )}

          {step === 'medicine' && (
            <>
              <Text style={styles.title}>{t.selectMedicines}</Text>
              <ScrollView contentContainerStyle={styles.optionsContainer}>
                {medicines.map((med) => {
                  const quantity = getQuantity(med);
                  const selected = quantity > 0;
                  return (
                    <TouchableOpacity
                      key={med.name}
                      style={[styles.card, selected ? styles.cardSelected : null]}
                      onPress={() => toggleMedicineInCart(med)}
                      activeOpacity={0.7}
                    >
                      {med.image && (
                        <Image
                          source={med.image}
                          style={styles.medicineImage}
                          resizeMode="cover"
                        />
                      )}
                      <Text
                        style={[styles.cardText, selected ? styles.cardSelectedText : null]}
                      >
                        {med.name} - {med.price}
                      </Text>
                      {selected && (
                        <>
                          <Text
                            style={{
                              color: 'white',
                              marginTop: 6,
                              fontSize: 12,
                              fontStyle: 'italic',
                            }}
                          >
                            Usage: {med.usage}
                          </Text>
                          <Text
                            style={{ color: 'white', fontSize: 12, fontStyle: 'italic' }}
                          >
                            Dosage: {med.amount}
                          </Text>
                        </>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              {cart.length > 0 && (
                <>
                  <View style={styles.cartContainer}>
                    <View style={styles.cartHeader}>
                      <Text style={styles.cartTitle}>{t.cartTitle}:</Text>
                      <TouchableOpacity onPress={clearCart} style={styles.clearCartButton}>
                        <Text style={styles.clearCartText}>{t.clearCart}</Text>
                      </TouchableOpacity>
                    </View>
                    {cart.map((item) => (
                      <View key={item.medicine.name} style={styles.cartItemRow}>
                        <Text style={styles.cartItem}>
                          {item.medicine.name} - ₹{(parseFloat(item.medicine.price.replace('₹', '').trim()) * item.quantity).toFixed(2)}
                        </Text>
                        <View style={styles.quantityControls}>
                          <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={() => decrementQuantity(item.medicine)}
                          >
                            <Text style={styles.quantityButtonText}>-</Text>
                          </TouchableOpacity>
                          <Text style={styles.quantityText}>{item.quantity}</Text>
                          <TouchableOpacity
                            style={styles.quantityButton}
                            onPress={() => incrementQuantity(item.medicine)}
                          >
                            <Text style={styles.quantityButtonText}>+</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))}
                    <Text style={styles.cartTotal}>
                      {t.totalPrice}: ₹{total.toFixed(2)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => setStep('checkout')}
                  >
                    <Text style={styles.buttonText}>{t.proceed}</Text>
                  </TouchableOpacity>
                </>
              )}
            </>
          )}

          {step === 'checkout' && (
            <ScrollView>
              <Text style={styles.title}>{t.checkout}</Text>
              <Text>{t.patientInfo}</Text>
              <TextInput
                placeholder={t.patientName}
                style={styles.input}
                value={patientName}
                onChangeText={setPatientName}
              />
              <TextInput
                placeholder={t.mobileNumber}
                style={styles.input}
                value={mobileNumber}
                keyboardType="phone-pad"
                onChangeText={setMobileNumber}
              />
              {selectedSymptom === 'ConsultPhysician' ? (
                <Text style={styles.contactMessage}>{t.consultPhysicianMessage}</Text>
              ) : (
                <View style={styles.orderSummaryBox}>
                  <Text style={{ marginTop: 10, marginBottom: 6, fontWeight: 'bold' }}>
                    {t.orderSummary}
                  </Text>
                  {cart.map((item) => (
                    <Text key={item.medicine.name}>
                      - {item.medicine.name} (x{item.quantity}) (₹{(parseFloat(item.medicine.price.replace('₹', '').trim()) * item.quantity).toFixed(2)})
                    </Text>
                  ))}
                  <Text>
                    {t.subtotal}: ₹{subtotal.toFixed(2)}
                  </Text>
                  <Text>
                    {t.tax}: ₹{tax.toFixed(2)}
                  </Text>
                  <Text style={{ fontWeight: 'bold' }}>
                    {t.total}: ₹{total.toFixed(2)}
                  </Text>
                </View>
              )}

              <View style={styles.paymentModeBox}>
                <Text style={{ marginTop: 10 }}>{t.selectPayment}</Text>
                <ScrollView horizontal style={{ marginVertical: 10 }}>
                  {['UPI', 'Credit/Debit Card', 'Net Banking', 'Wallet'].map((mode) => (
                    <TouchableOpacity
                      key={mode}
                      style={[
                        styles.paymentOption,
                        selectedPaymentMode === mode && styles.paymentOptionSelected,
                      ]}
                      onPress={() => setSelectedPaymentMode(mode)}
                    >
                      <Text>{mode}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <TouchableOpacity
                style={[
                  styles.button,
                  (!selectedPaymentMode || !patientName || !mobileNumber) ? styles.disabled : null,
                ]}
                onPress={placeOrder}
                disabled={!selectedPaymentMode || !patientName || !mobileNumber}
              >
                <Text style={styles.buttonText}>{t.placeOrder}</Text>
              </TouchableOpacity>
            </ScrollView>
          )}

          {step === 'confirmation' && (
            <>
              {selectedSymptom === 'ConsultPhysician' && prescriptionId.length > 0 && (
                <Text style={styles.prescriptionIdText}>
                  {t.prescriptionId} {prescriptionId}
                </Text>
              )}
              {transactionId.length > 0 && (
                <Text style={styles.transactionId}>
                  {t.transactionId} {transactionId}
                </Text>
              )}
              <View style={{ alignItems: 'center', marginVertical: 20 }}>
                <QRCodeSVG value={selectedSymptom === 'ConsultPhysician' ? prescriptionId : prescriptionDetails} size={200} />
              </View>
              <Text style={{ textAlign: 'center', marginBottom: 12 }}>{t.showQR}</Text>
              <View style={styles.instructions}>
                <Text style={styles.instructionsTitle}>{t.instructionsTitle}</Text>
                <Text>{t.instruction1}</Text>
                <Text>{t.instruction2}</Text>
                <Text>{t.instruction3}</Text>
              </View>
              <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  setStep('welcome');
                  setSelectedLanguage('English');
                  setSelectedSymptom('Fever');
                  setCart([]);
                  setPatientName('');
                  setMobileNumber('');
                  setSelectedPaymentMode(null);
                  setOrderPlaced(false);
                  setTransactionId('');
                  setPrescriptionId('');
                }}
              >
                <Text style={styles.buttonText}>{t.startOver}</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  container: { flex: 1, padding: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { color: 'white', fontSize: 26, marginBottom: 20, fontWeight: 'bold', textAlign: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 7,
    width: '45%',
    borderRadius: 10,
    elevation: 5,
  },
  cardSelected: { backgroundColor: '#f35d21ff' },
  cardText: { textAlign: 'center' },
  cardSelectedText: { color: 'white', fontWeight: 'bold' },
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginBottom: 10 },
  medicineImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    alignSelf: 'center',
  },
  paymentOption: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginRight: 10,
    borderRadius: 6,
  },
  paymentOptionSelected: { backgroundColor: '#ddd' },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 15,
  },
  disabled: { backgroundColor: '#9ec9f7' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
  input: {
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 8,
    borderRadius: 6,
  },
  instructions: {
    backgroundColor: '#fff8dc',
    padding: 15,
    marginVertical: 20,
    borderRadius: 10,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 16,
  },
  transactionId: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    fontSize: 16,
  },
  prescriptionIdText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 18,
  },
  backButton: {
    marginBottom: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 18,
    color: '#f4f4f4ff',
  },
  contactMessage: {
    marginVertical: 10,
    fontStyle: 'italic',
    color: '#fff',
  },
  cartContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  clearCartButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#bb0000',
    borderRadius: 5,
  },
  clearCartText: {
    color: 'white',
    fontWeight: 'bold',
  },
  cartItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 3,
  },
  cartItem: {
    color: 'white',
    fontSize: 14,
    flex: 1,
  },
  cartTotal: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  quantityButton: {
    backgroundColor: '#005bbb',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
  },
  quantityButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 20,
    lineHeight: 20,
  },
  quantityText: {
    color: 'white',
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderSummaryBox: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
  },
  paymentModeBox: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 12,
    marginTop: 10,
  },
});

export default App;
  