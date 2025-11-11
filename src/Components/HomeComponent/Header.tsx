import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';

const Header: React.FC = () => {
  
  return (
    <View style={{ padding: 16, backgroundColor: '#000' }}>
      {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}> */}
        
        {/* <TouchableOpacity> */}
          {/* <Text style={{ fontSize: 18 }}>🛒 ({cartCount})</Text> */}
        {/* </TouchableOpacity> */}
      {/* </View>*/}
      <TextInput
        placeholder="Search products..."
        style={{
          marginTop: 12,
          padding: 10,
          backgroundColor: '#F2F2F2',
          borderRadius: 8,
        }}
      />
    </View>
  );
};

export default Header;
