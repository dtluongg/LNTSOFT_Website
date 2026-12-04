import React from 'react'
// TODO: Thay bằng 4 hình ảnh thực tế của Smart Warehouse khi có ảnh chính thức
import image1 from '@/assets/components/industryPage/Smart_Warehouse/pic1.png';
import image2 from '@/assets/components/industryPage/Smart_Warehouse/pic2.png';
import image3 from '@/assets/components/industryPage/Smart_Warehouse/pic3.png';
import image4 from '@/assets/components/industryPage/Smart_Warehouse/pic4.png';

interface CapabilityItem {
  title: string
  desc: string
}

interface CapabilityBlock {
  id: string
  image: string
  imageAlt: string
  imageOnRight: boolean
  items: CapabilityItem[]
}

const CAPABILITY_BLOCKS: CapabilityBlock[] = [
  {
    id: '01',
    image: image1,
    imageAlt: 'Warehouse Layout, Bin Location & Intelligent Put-Away',
    imageOnRight: true,
    items: [
      {
        title: 'Warehouse Layout & Bin Location Management',
        desc: 'Define and manage warehouse layouts, storage zones, racks, shelves, and bin locations. Guide warehouse operators to appropriate storage locations based on available capacity and storage requirements.',
      },
      {
        title: 'Intelligent Put-Away & Storage Allocation',
        desc: 'Recommend suitable storage locations for incoming materials based on warehouse capacity, material characteristics, lot/batch information, and predefined storage rules.',
      },
    ],
  },
  {
    id: '02',
    image: image2,
    imageAlt: 'Goods Receiving, Lot/Batch Control & PDA Mobile Operations',
    imageOnRight: false,
    items: [
      {
        title: 'Goods Receiving & Inspection Management',
        desc: 'Manage incoming goods receiving, quantity verification, barcode/QR generation, and inspection status management.',
      },
      {
        title: 'Lot/Batch-Wise Fabric & Accessories Warehouse Management',
        desc: 'Manage fabric rolls and accessories through lot/batch-wise identification, warehouse storage control, inventory tracking, and end-to-end traceability.',
      },
      {
        title: 'PDA-Based Mobile Warehouse Operations',
        desc: 'Execute warehouse transactions using barcode and QR code scanning through PDA-based mobile computing devices with real-time transaction updates and accurate inventory processing.',
      },
    ],
  },
  {
    id: '03',
    image: image3,
    imageAlt: 'WIP & Finished Goods Warehouse Management',
    imageOnRight: true,
    items: [
      {
        title: 'WIP Warehouse Management',
        desc: 'Track work-in-progress (WIP) inventory throughout apparel manufacturing processes, with process-wise and location-wise inventory monitoring and traceability.',
      },
      {
        title: 'Finished Goods Warehouse Management',
        desc: 'Manage finished goods receiving, storage, picking, packing, and dispatch, supported by structured warehouse layouts and bin location management.',
      },
    ],
  },
  {
    id: '04',
    image: image4,
    imageAlt: 'Distribution Centre, 3PL & Inventory Exception Monitoring',
    imageOnRight: false,
    items: [
      {
        title: 'Distribution Centre Management',
        desc: 'Coordinate inventory handling, storage, stock transfers, and distribution activities across multiple distribution centers.',
      },
      {
        title: 'Third-Party Logistics (3PL) Management',
        desc: 'Support warehouse operations, inventory tracking, and stock handling for third-party logistics service providers.',
      },
      {
        title: 'Inventory Alerts & Exception Monitoring',
        desc: 'Generate alerts for low stock, stock discrepancies, pending warehouse transactions, incorrect storage locations, and other inventory exceptions.',
      },
    ],
  },
]

export default function SmartWarehouseCapabilities() {
  return (
    <div id="capabilities" className="w-full bg-surface">
      {CAPABILITY_BLOCKS.map((block, index) => {
        const isSurfaceSection = index % 2 === 0
        const sectionBg = isSurfaceSection ? 'bg-surface' : 'bg-background'
        const cardBg = isSurfaceSection ? 'bg-background' : 'bg-surface'

        return (
          <section key={block.id} className={`section-padding ${sectionBg}`}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              {index === 0 && (
                <div className="mb-12 sm:mb-16 text-center sm:text-left">
                  <h2 className="heading-section">
                    Key <span className="text-lnt-blue">Capabilities</span>
                  </h2>
                  <p className="text-lead mt-4">
                    Smart layout &amp; bin control, PDA mobile execution, WIP &amp; finished goods tracking, and proactive exception monitoring.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Cột Nội dung */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    block.imageOnRight ? '' : 'order-1 lg:order-2'
                  }`}
                >
                  {block.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="space-y-1.5">
                      <h3 className="heading-card">
                        {item.title}
                      </h3>
                      <p className="text-standard">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Cột Hình ảnh sạch sẽ theo phong cách WorkNoteCapabilities */}
                <div
                  className={`lg:col-span-6 ${
                    block.imageOnRight ? '' : 'order-2 lg:order-1'
                  }`}
                >
                  <div className={`rounded-2xl border border-slate-200 overflow-hidden shadow-lg ${cardBg}`}>
                    <img
                      src={block.image}
                      alt={block.imageAlt}
                      className="w-full h-auto object-contain block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
