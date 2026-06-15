import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

const GameScreen = () => {
    const [term, setTerm] = useState("");
    const [result, setResult] = useState("");
    const [secretNum, setSecretNum] = useState(generateRandomNumber());
    const [attemptsLeft, setAttemptsLeft] = useState(3);
    const [gameOver, setGameOver] = useState(false);

    function generateRandomNumber() {
        // Número aleatório entre 1 e 9
        return Math.floor(Math.random() * 10);
    }

    function handleChange(text) {
        setTerm(text);
    }

    function restartGame() {
        setSecretNum(generateRandomNumber());
        setAttemptsLeft(3);
        setTerm("");
        setResult("");
        setGameOver(false);
    }

    function checkGuess() {
        if (gameOver) return;

        let newResult = "";

        if (term === "") {
            newResult = "Coloque um número.";
            setResult(newResult);
            return;
        }

        const guess = parseInt(term);

        if (isNaN(guess) || guess < 0 || guess > 9) {
            newResult = "Escolha um número de 0 a 9.";
            setResult(newResult);
            return;
        }

        if (guess === secretNum) {
            newResult = "Aeeee você acertou! ;D";
            setGameOver(true);
        } else {
            const newAttempts = attemptsLeft - 1;
            setAttemptsLeft(newAttempts);

            if (newAttempts === 0) {
                newResult = `Você perdeu! O número era ${secretNum}.`;
                setGameOver(true);
            } else {
                newResult = `Errou! Tentativas restantes: ${newAttempts}`;
            }
        }

        setResult(newResult);
        setTerm("");
    }

    return (
        <View style={styles.container}>
            <Text style={styles.head}>
                Adivinhe um número de 0 a 9
            </Text>
            
            {!gameOver && (
                <>
                    <CustomInput
                        placeholder="Escolha com cuidado... ;p"
                        onChangeText={handleChange}
                        value={term}
                        keyboardType="numeric"
                    />
                    <CustomButton title="Chutar" onPress={checkGuess} />
                </>
            )}

            {result !== "" && (
                <Text style={styles.result}>{result}</Text>
            )}

            {gameOver && (
                <CustomButton 
                    title="Reiniciar Jogo" 
                    onPress={restartGame} 
                    style={styles.restartButton} 
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0F0242",
        padding: 16,
    },
    head: {
        fontWeight: "bold",
        fontSize: 24,
        marginBottom: 20,
        color: "#06F74A",
        textAlign: "center",
    },
    result: {
        marginTop: 20,
        fontSize: 18,
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
    restartButton: {
        backgroundColor: "#06F74A",
        marginTop: 20,
    }
});

export default GameScreen;