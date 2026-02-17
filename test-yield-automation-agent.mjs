import assert from 'node:assert/strict';
import { getSystemPrompt } from './agent.js';

function run() {
    const prompt = getSystemPrompt({
        proposeEnabled: true,
        disputeEnabled: true,
        commitmentText: 'Automatically deploy funds to yield opportunities.',
    });

    assert.ok(prompt.includes('yield automation agent'));
    assert.ok(prompt.includes('optimize yield generation'));
    assert.ok(prompt.includes('Commitment text'));
    assert.ok(prompt.includes('yield opportunities'));
    assert.ok(prompt.includes('rebalance'));
    console.log('[test] yield automation agent prompt OK');
}

run();
