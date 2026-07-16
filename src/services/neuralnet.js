/**
 * Simple Feedforward Neural Network with Backpropagation
 * Implemented from scratch for Chatbot Intent Classification.
 */

// Math helpers
function sigmoid(x) {
  return 1 / (1 + Math.exp(-x))
}

// Derivative of sigmoid for backprop
function dSigmoid(y) {
  return y * (1 - y)
}

/**
 * Multi-layer Perceptron (1 Hidden Layer)
 */
export class NeuralNetwork {
  constructor(inputNodes, hiddenNodes, outputNodes, learningRate = 0.1) {
    this.inputNodes = inputNodes
    this.hiddenNodes = hiddenNodes
    this.outputNodes = outputNodes
    this.learningRate = learningRate

    // Initialize weights and biases randomly between -1 and 1
    this.weightsIH = Array(this.hiddenNodes).fill(0).map(() => 
      Array(this.inputNodes).fill(0).map(() => Math.random() * 2 - 1)
    )
    
    this.weightsHO = Array(this.outputNodes).fill(0).map(() => 
      Array(this.hiddenNodes).fill(0).map(() => Math.random() * 2 - 1)
    )
    
    this.biasH = Array(this.hiddenNodes).fill(0).map(() => Math.random() * 2 - 1)
    this.biasO = Array(this.outputNodes).fill(0).map(() => Math.random() * 2 - 1)
  }

  /**
   * Feedforward logic (Predict)
   * @param {number[]} inputArray 
   * @returns {number[]} Output probabilities
   */
  predict(inputArray) {
    if (inputArray.length !== this.inputNodes) {
      throw new Error(`Expected input size ${this.inputNodes}, got ${inputArray.length}`)
    }

    // Input to Hidden
    const hidden = Array(this.hiddenNodes).fill(0)
    for (let i = 0; i < this.hiddenNodes; i++) {
      let sum = 0
      for (let j = 0; j < this.inputNodes; j++) {
        sum += inputArray[j] * this.weightsIH[i][j]
      }
      hidden[i] = sigmoid(sum + this.biasH[i])
    }

    // Hidden to Output
    const output = Array(this.outputNodes).fill(0)
    for (let i = 0; i < this.outputNodes; i++) {
      let sum = 0
      for (let j = 0; j < this.hiddenNodes; j++) {
        sum += hidden[j] * this.weightsHO[i][j]
      }
      output[i] = sigmoid(sum + this.biasO[i])
    }

    return output
  }

  /**
   * Train using Backpropagation
   * @param {number[]} inputArray 
   * @param {number[]} targetArray 
   */
  train(inputArray, targetArray) {
    // 1. FEEDFORWARD
    // Input to Hidden
    const hidden = Array(this.hiddenNodes).fill(0)
    for (let i = 0; i < this.hiddenNodes; i++) {
      let sum = 0
      for (let j = 0; j < this.inputNodes; j++) {
        sum += inputArray[j] * this.weightsIH[i][j]
      }
      hidden[i] = sigmoid(sum + this.biasH[i])
    }

    // Hidden to Output
    const output = Array(this.outputNodes).fill(0)
    for (let i = 0; i < this.outputNodes; i++) {
      let sum = 0
      for (let j = 0; j < this.hiddenNodes; j++) {
        sum += hidden[j] * this.weightsHO[i][j]
      }
      output[i] = sigmoid(sum + this.biasO[i])
    }

    // 2. BACKPROPAGATION
    // Calculate output errors (Target - Output)
    const outputErrors = Array(this.outputNodes).fill(0)
    for (let i = 0; i < this.outputNodes; i++) {
      outputErrors[i] = targetArray[i] - output[i]
    }

    // Calculate hidden layer errors
    const hiddenErrors = Array(this.hiddenNodes).fill(0)
    for (let i = 0; i < this.hiddenNodes; i++) {
      let sum = 0
      for (let j = 0; j < this.outputNodes; j++) {
        // Transpose WeightsHO
        sum += this.weightsHO[j][i] * outputErrors[j]
      }
      hiddenErrors[i] = sum
    }

    // 3. OPTIMIZE WEIGHTS & BIASES (Gradient Descent)

    // Adjust Hidden to Output Weights
    for (let i = 0; i < this.outputNodes; i++) {
      // Delta Weight = Error * Derivative(Output) * LearningRate * Hidden
      const gradient = outputErrors[i] * dSigmoid(output[i]) * this.learningRate
      this.biasO[i] += gradient
      for (let j = 0; j < this.hiddenNodes; j++) {
        this.weightsHO[i][j] += gradient * hidden[j]
      }
    }

    // Adjust Input to Hidden Weights
    for (let i = 0; i < this.hiddenNodes; i++) {
      const gradient = hiddenErrors[i] * dSigmoid(hidden[i]) * this.learningRate
      this.biasH[i] += gradient
      for (let j = 0; j < this.inputNodes; j++) {
        this.weightsIH[i][j] += gradient * inputArray[j]
      }
    }
  }
}
