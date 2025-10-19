const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai').default;
const { gauss_forward, gauss_backward, gauss } = require('../gauss_functions');

chai.use(sinonChai);
const expect = chai.expect;

describe('Matrix mocks in Gauss algorithm', () => {
  it('gauss_forward calls mull_add with correct arguments', () => {
    const mockMatrix = {
      get_rows: sinon.stub().returns(3),
      get_cols: sinon.stub().returns(4),
      get: sinon.stub(),
      mull_add: sinon.spy(),
      swap_with_nonzero_row: sinon.spy(),
    };

    mockMatrix.get.withArgs(0, 0).returns(2);
    mockMatrix.get.withArgs(1, 0).returns(4);
    mockMatrix.get.withArgs(2, 0).returns(6);

    gauss_forward(mockMatrix);

    expect(mockMatrix.mull_add).to.have.been.calledWith(1, 0, -2);
    expect(mockMatrix.mull_add).to.have.been.calledWith(2, 0, -3);
  });

  it('gauss_forward calls swap_with_nonzero_row when pivot is zero', () => {
    const mockMatrix = {
      get_rows: sinon.stub().returns(3),
      get_cols: sinon.stub().returns(4),
      get: sinon.stub().returns(0),
      mull_add: sinon.spy(),
      swap_with_nonzero_row: sinon.spy(),
    };

    gauss_forward(mockMatrix);

    expect(mockMatrix.swap_with_nonzero_row).to.have.been.calledWith(0);
  });

  it('gauss returns null if exists_wrong_row is true', () => {
    const mockMatrix = {
      get_rows: sinon.stub().returns(2),
      get_cols: sinon.stub().returns(3),
      get: sinon.stub().returns(0),
      mull_add: sinon.spy(),
      swap_with_nonzero_row: sinon.spy(),
      exists_wrong_row: sinon.stub().returns(true),
      exists_zero_row: sinon.stub().returns(false),
    };

    const result = gauss(mockMatrix);
    expect(result).to.equal(null);
  });

  it('gauss_backward computes correct solution using get()', () => {
    const mockMatrix = {
      get_rows: sinon.stub().returns(2),
      get_cols: sinon.stub().returns(3),
      get: sinon.stub(),
    };

    // x + y = 3, y = 1 -> [2,1]
    mockMatrix.get.withArgs(1, 1).returns(1); // a22
    mockMatrix.get.withArgs(1, 2).returns(1); // b2
    mockMatrix.get.withArgs(0, 0).returns(1); // a11
    mockMatrix.get.withArgs(0, 1).returns(1); // a12
    mockMatrix.get.withArgs(0, 2).returns(3); // b1

    const result = gauss_backward(mockMatrix);
    expect(result).to.deep.equal([2, 1]);
  });
});
