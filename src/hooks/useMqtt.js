import { useEffect, useState } from 'react';
import mqtt from 'mqtt';

export const useMqtt = (brokerUrl, topic) => {
  const [data, setData] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Ganti dengan IP Address broker Mosquitto kamu (misal: 'ws://192.168.1.10:9001')
    const client = mqtt.connect(brokerUrl);

    client.on('connect', () => {
      console.log('MQTT Connected');
      setIsConnected(true);
      client.subscribe(topic);
    });

    client.on('message', (receivedTopic, message) => {
      if (receivedTopic === topic) {
        try {
          const parsedData = JSON.parse(message.toString());
          setData(parsedData);
        } catch (err) {
          console.error('Error parsing MQTT message:', err);
        }
      }
    });

    client.on('error', (err) => {
      console.error('MQTT Error:', err);
    });

    return () => {
      client.end();
    };
  }, [brokerUrl, topic]);

  return { data, isConnected };
};