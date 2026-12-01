'use client';

import { useVals } from '@/lib/vals/CaseQuantum';

// Generated from design/CaseQuantum.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseQuantumPageInteractive() {
  const v = useVals();
  return (
    <div className="da769903">
      {' '}
      <div className="dd08feb7">
        <p className="d4f8601f">{'A sample of the lab style'}</p>
        <h2 className="d8b55b36">{'Try it: one qubit'}</h2>
        <p className="d991a941">
          {
            'An ordinary bit is 0 or 1. A qubit can sit in between until you look at it. Press the buttons and watch the odds.'
          }
        </p>
      </div>{' '}
      <div className="ddcc70bf">
        {' '}
        <div className="d08783a1">
          <span className="d6c199f8">{'The qubit is'}</span>
          <span className="d2cfca12">{v.name}</span>
        </div>{' '}
        <div className="dbc8f365">
          {' '}
          <div className="db264e9d">
            <span className="d3852609">{'Chance of 0'}</span>
            <span className="dc00250e">
              <span className="d17a5b87" style={{ width: v.w0 }}></span>
            </span>
            <span className="d5602eb2">{v.p0}</span>
          </div>{' '}
          <div className="db264e9d">
            <span className="d3852609">{'Chance of 1'}</span>
            <span className="dc00250e">
              <span className="da52b81f" style={{ width: v.w1 }}></span>
            </span>
            <span className="d5602eb2">{v.p1}</span>
          </div>{' '}
        </div>{' '}
      </div>{' '}
      <div className="dfa70adc">
        <button className="d6018d19" type="button" onClick={v.flip}>
          {'Flip'}
        </button>
        <button className="d6018d19" type="button" onClick={v.mix}>
          {'Mix'}
        </button>
        <button className="d7c04486" type="button" onClick={v.measure}>
          {'Measure'}
        </button>
        <button className="d04a2d79" type="button" onClick={v.reset}>
          {'Reset'}
        </button>
      </div>{' '}
      <div className="d4c3fb04" role="status">
        <span aria-live="polite">{v.msg}</span>
        <span className="d0cc763c">
          {'Measured so far: 0 came up '}
          {v.c0}
          {' times, 1 came up '}
          {v.c1}
          {' times.'}
        </span>
      </div>{' '}
      <p className="db20dc21">
        {'For the curious: Flip is the X gate and Mix is the Hadamard gate. Try Mix, then Mix again.'}
      </p>{' '}
    </div>
  );
}
