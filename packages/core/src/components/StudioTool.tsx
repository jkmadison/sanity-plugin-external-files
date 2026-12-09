import React, { lazy, Suspense } from 'react'
import { VendorConfiguration } from '../types'
import CredentialsProvider from './Credentials/CredentialsProvider'
import SpinnerBox from './SpinnerBox'

// Lazy, so sanity's private-internals /lazy entry that Browser imports stays out of the studio's initial load
const Browser = lazy(() => import('./Browser/Browser'))

const StudioTool: React.FC<VendorConfiguration> = (props) => {
  return (
    <CredentialsProvider vendorConfig={props}>
      <Suspense fallback={<SpinnerBox />}>
        <Browser vendorConfig={props} />
      </Suspense>
    </CredentialsProvider>
  )
}

export default StudioTool
