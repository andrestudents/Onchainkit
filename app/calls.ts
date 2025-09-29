const clickContractAddress = '0x45FeBCbcE48212B2061C984c29b1C13089e6C36F';
const clickContractAbi = [
    {
        type: 'function',
        name: 'click',
        inputs: [],
        outputs: [],
        stateMutability: 'nonpayable',
    },
] as const;

export const calls = [
    {
        address: clickContractAddress,
        abi: clickContractAbi,
        functionName: 'click',
        args: [],
    }
];