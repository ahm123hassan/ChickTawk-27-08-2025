// Farm data
const farms = {
    1: {
        id: 1,
        name: "Sunrise Poultry Farm",
        shortForm: "SPF",
        location: "Portland, Oregon",
        established: 2005,
        description: "A modern chicken farm with 5 houses and capacity for 50,000 birds.",
        totalHouses: 5,
        production: "Broilers",
        status: "Active",
        houses: [
            { id: 1, name: "House A1", capacity: 10000, type: "Broiler", buildYear: 2005, status: "Active" },
            { id: 2, name: "House A2", capacity: 10000, type: "Broiler", buildYear: 2005, status: "Active" },
            { id: 3, name: "House B1", capacity: 12000, type: "Broiler", buildYear: 2008, status: "Active" },
            { id: 4, name: "House B2", capacity: 12000, type: "Broiler", buildYear: 2008, status: "Inactive" },
            { id: 5, name: "House C1", capacity: 6000, type: "Breeding", buildYear: 2012, status: "Active" }
        ]
    },
    2: {
        id: 2,
        name: "Golden Egg Farm",
        shortForm: "GEF",
        location: "Austin, Texas",
        established: 2010,
        description: "Specialty egg production farm with 3 houses focusing on free-range eggs.",
        totalHouses: 3,
        production: "Eggs",
        houses: [
            { id: 6, name: "Layer House 1", capacity: 8000, type: "Free-Range Layers", buildYear: 2010 },
            { id: 7, name: "Layer House 2", capacity: 8000, type: "Free-Range Layers", buildYear: 2010 },
            { id: 8, name: "Layer House 3", capacity: 10000, type: "Organic Layers", buildYear: 2015 }
        ]
    },
    3: {
        id: 3,
        name: "Valley View Poultry",
        shortForm: "VVP",
        location: "Fresno, California",
        established: 2015,
        description: "Large-scale operation with 8 houses specializing in organic chicken.",
        totalHouses: 8,
        production: "Organic Broilers",
        houses: [
            { id: 9, name: "Organic 1", capacity: 5000, type: "Organic Broiler", buildYear: 2015 },
            { id: 10, name: "Organic 2", capacity: 5000, type: "Organic Broiler", buildYear: 2015 },
            { id: 11, name: "Organic 3", capacity: 5000, type: "Organic Broiler", buildYear: 2016 },
            { id: 12, name: "Organic 4", capacity: 5000, type: "Organic Broiler", buildYear: 2016 },
            { id: 13, name: "Organic 5", capacity: 6000, type: "Organic Broiler", buildYear: 2018 },
            { id: 14, name: "Organic 6", capacity: 6000, type: "Organic Broiler", buildYear: 2018 },
            { id: 15, name: "Processing 1", capacity: 0, type: "Processing", buildYear: 2017 },
            { id: 16, name: "Storage 1", capacity: 0, type: "Storage", buildYear: 2017 }
        ]
    },
    4: {
        id: 4,
        name: "Meadow Creek Farm",
        shortForm: "MCF",
        location: "Madison, Wisconsin",
        established: 2008,
        description: "Family-owned farm with 4 houses focusing on sustainable practices.",
        totalHouses: 4,
        production: "Mixed",
        houses: [
            { id: 17, name: "North House", capacity: 7500, type: "Broiler", buildYear: 2008 },
            { id: 18, name: "South House", capacity: 7500, type: "Broiler", buildYear: 2008 },
            { id: 19, name: "East House", capacity: 5000, type: "Layer", buildYear: 2010 },
            { id: 20, name: "West House", capacity: 5000, type: "Layer", buildYear: 2010 }
        ]
    },
    5: {
        id: 5,
        name: "Blue Ridge Poultry",
        shortForm: "BRP",
        location: "Asheville, North Carolina",
        established: 2012,
        description: "Mountain region farm with 6 houses specializing in heritage breeds.",
        totalHouses: 6,
        production: "Heritage Breeds",
        houses: [
            { id: 21, name: "Heritage 1", capacity: 3000, type: "Heritage Broiler", buildYear: 2012 },
            { id: 22, name: "Heritage 2", capacity: 3000, type: "Heritage Broiler", buildYear: 2012 },
            { id: 23, name: "Heritage 3", capacity: 3000, type: "Heritage Broiler", buildYear: 2014 },
            { id: 24, name: "Heritage 4", capacity: 3000, type: "Heritage Broiler", buildYear: 2014 },
            { id: 25, name: "Heritage Layer 1", capacity: 2500, type: "Heritage Layer", buildYear: 2016 },
            { id: 26, name: "Heritage Layer 2", capacity: 2500, type: "Heritage Layer", buildYear: 2016 }
        ]
    }
};

// Function to edit house
function editHouse(houseId, farmId) {
    let house;

    // Find the house
    for (const farm in farms) {
        for (const h of farms[farm].houses) {
            if (h.id === parseInt(houseId)) {
                house = h;
                farmId = parseInt(farm);
                break;
            }
        }
        if (house) break;
    }

    if (!house) {
        alert('House not found');
        return;
    }

    // Create modal if it doesn't exist
    let modal = document.getElementById('editHouseModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'editHouseModal';
        modal.className = 'modal fade';
        modal.tabIndex = '-1';
        modal.setAttribute('aria-labelledby', 'editHouseModalLabel');
        modal.setAttribute('aria-hidden', 'true');

        document.body.appendChild(modal);
    }

    // Set modal content
    modal.innerHTML = `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="editHouseModalLabel">Edit House: ${house.name}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form id="editHouseForm">
            <div class="mb-3">
              <label for="houseCode" class="form-label">House Code</label>
              <input type="text" class="form-control" id="houseCode" value="${house.name.match(/[A-Z]\d+/i)?.[0] || house.name.split(' ').pop()}" maxlength="3" pattern="[A-Za-z0-9]{1,3}" required>
              <small class="text-muted">Up to 3 alphanumeric characters</small>
            </div>
            <div class="mb-3">
              <label for="houseName" class="form-label">House Name</label>
              <input type="text" class="form-control" id="houseName" value="${house.name}" required>
            </div>
            <div class="mb-3">
              <label for="houseType" class="form-label">Type</label>
              <input type="text" class="form-control" id="houseType" value="${house.type}" required>
            </div>
            <div class="mb-3">
              <label for="houseCapacity" class="form-label">Capacity</label>
              <input type="number" class="form-control" id="houseCapacity" value="${house.capacity}" required>
            </div>
            <div class="mb-3">
              <label for="houseBuildYear" class="form-label">Build Year</label>
              <input type="number" class="form-control" id="houseBuildYear" value="${house.buildYear}" required>
            </div>
            <div class="mb-3">
              <label for="houseStatus" class="form-label">Status</label>
              <select class="form-control" id="houseStatus" required>
                <option value="Active" ${house.status === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Inactive" ${house.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
              </select>
            </div>
            <input type="hidden" id="houseId" value="${house.id}">
            <input type="hidden" id="farmId" value="${farmId}">
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-primary" onclick="saveHouse()">Save Changes</button>
        </div>
      </div>
    </div>
  `;

    // Show the modal
    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
}

// Function to save house changes
function saveHouse() {
    const houseId = parseInt(document.getElementById('houseId').value);
    const farmId = parseInt(document.getElementById('farmId').value);

    // Find the house
    let house;
    for (const h of farms[farmId].houses) {
        if (h.id === houseId) {
            house = h;
            break;
        }
    }

    if (!house) {
        alert('House not found');
        return;
    }

    // Update house data
    house.code = document.getElementById('houseCode').value;
    house.name = document.getElementById('houseName').value;
    house.type = document.getElementById('houseType').value;
    house.capacity = parseInt(document.getElementById('houseCapacity').value);
    house.buildYear = parseInt(document.getElementById('houseBuildYear').value);
    house.status = document.getElementById('houseStatus').value;

    // Close the modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('editHouseModal'));
    modal.hide();

    // Update page content if we're on the houses page
    if (window.location.pathname.includes('houses.html')) {
        updateHouseCard(house);
    }

    alert('House updated successfully!');
}

// Function to update house card after edit
function updateHouseCard(house) {
    const houseCards = document.querySelectorAll('.card');
    for (let card of houseCards) {
        const cardTitle = card.querySelector('.card-title');
        if (cardTitle && cardTitle.textContent === house.name) {
            // Update card with new information
            cardTitle.textContent = house.name;

            const listItems = card.querySelectorAll('.list-group-item');
            listItems[0].textContent = `Type: ${house.type}`;
            listItems[1].textContent = `Capacity: ${house.capacity.toLocaleString()} birds`;
            listItems[2].textContent = `Built: ${house.buildYear}`;
        }
    }
}

// Controllers data
let controllers = [
    {
        id: 1,
        name: "Controller 1",
        brand: "SensorTech",
        model: "T1000-X",
        farmId: 1,
        houseId: 1,
        reportingInterval: 5,
        active: true,
        longitude: -122.6765,
        latitude: 45.5231
    },
    {
        id: 2,
        name: "Controller 2",
        brand: "ClimateControl",
        model: "HC500",
        farmId: 1,
        houseId: 2,
        reportingInterval: 10,
        active: true,
        longitude: -122.6768,
        latitude: 45.5235
    },
    {
        id: 3,
        name: "Controller 3",
        brand: "FarmSense",
        model: "FM200",
        farmId: 2,
        houseId: 6,
        reportingInterval: 30,
        active: false,
        longitude: -97.7431,
        latitude: 30.2672
    }
];

// Generate a unique ID for new Controllers
function generatecontrollerId() {
    const ids = controllers.map(device => device.id);
    return Math.max(0, ...ids) + 1;
}

// Sensors data
let sensors = [];

// Sensor mappings data
let sensorMappings = [
    {
        id: 1,
        controllerId: 1,
        type: "Temperature",
        label: "Main Temperature",
        min: 65,
        max: 85,
        calibrationValue: 0.5,
        expression: "x * 1.02",
        tolerance: 5,
        constantValue: 0,
        alertDuration: 30,
        sensorType: "Analog",
        alarmEnabled: true
    },
    {
        id: 2,
        controllerId: 1,
        type: "Humidity",
        label: "Primary Humidity",
        min: 40,
        max: 70,
        calibrationValue: 0,
        expression: "x + 2",
        tolerance: 8,
        constantValue: 0,
        alertDuration: 45,
        sensorType: "Digital",
        alarmEnabled: true
    },
    {
        id: 3,
        controllerId: 1,
        type: "Ammonia",
        label: "Ammonia",
        min: 1,
        max: 5,
        calibrationValue: 0,
        expression: "x + 2",
        tolerance: 8,
        constantValue: 0,
        alertDuration: 45,
        sensorType: "Digital",
        alarmEnabled: true
    },
    {
        id: 4,
        controllerId: 2,
        type: "Ammonia",
        label: "Ammonia Level",
        min: 0,
        max: 25,
        calibrationValue: 1,
        expression: "x",
        tolerance: 10,
        constantValue: 0,
        alertDuration: 60,
        sensorType: "Digital",
        alarmEnabled: true
    }
];

// Generate a unique ID for new sensors
function generateSensorId() {
    if (sensors.length === 0) return 1;
    const ids = sensors.map(sensor => sensor.id);
    return Math.max(0, ...ids) + 1;
}

// Generate a unique ID for sensor mappings
function generateMappingId() {
    if (sensorMappings.length === 0) return 1;
    const ids = sensorMappings.map(mapping => mapping.id);
    return Math.max(0, ...ids) + 1;
}

// Batch data
let batches = [
    {
        id: 1,
        batchNumber: "B001",
        farmId: 1,
        houseId: 1,
        startDate: "2023-10-01",
        birdCount: 10000,
        status: "Active"
    },
    {
        id: 2,
        batchNumber: "B002",
        farmId: 2,
        houseId: 6,
        startDate: "2023-09-15",
        birdCount: 8000,
        status: "Harvested"
    }
];

// Function to display batch numbers
function displayBatches() {
    const batchTable = document.getElementById('batchTable');
    if (!batchTable) return;

    batchTable.innerHTML = '';

    batches.forEach(batch => {
        const farm = farms[batch.farmId];
        const house = farm.houses.find(h => h.id === batch.houseId);

        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${batch.batchNumber}</td>
      <td>${farm.name}</td>
      <td>${house.name}</td>
      <td>${batch.startDate}</td>
      <td><span class="badge ${batch.status === 'Active' ? 'bg-success' : 'bg-secondary'}">${batch.status}</span></td>
      <td>${batch.birdCount.toLocaleString()}</td>
      <td>
        <button class="btn btn-sm btn-warning" onclick="editBatch(${batch.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
      </td>
    `;
        batchTable.appendChild(row);
    });
}

// Initialize batch number display when page loads
// Initialized flocks data
let initializedFlocks = [
    {
        batchNumber: "SPF-A1-231001",
        farmId: 1,
        houseId: 1,
        placementDate: "2023-10-01",
        birdCount: 10000,
        birdType: "broiler",
        breed: "Ross 308",
        status: "Active"
    },
    {
        batchNumber: "GEF-L1-230915",
        farmId: 2,
        houseId: 6,
        placementDate: "2023-09-15",
        birdCount: 8000,
        birdType: "layer",
        breed: "Hy-Line Brown",
        status: "Active"
    },
    {
        batchNumber: "VVP-O1-230820",
        farmId: 3,
        houseId: 9,
        placementDate: "2023-08-20",
        birdCount: 5000,
        birdType: "broiler",
        breed: "Cobb 500",
        status: "Harvested"
    },
    {
        batchNumber: "MCF-NH-230905",
        farmId: 4,
        houseId: 17,
        placementDate: "2023-09-05",
        birdCount: 7500,
        birdType: "broiler",
        breed: "Ross 708",
        status: "Active"
    },
    {
        batchNumber: "BRP-H1-231010",
        farmId: 5,
        houseId: 21,
        placementDate: "2023-10-10",
        birdCount: 3000,
        birdType: "breeder",
        breed: "Heritage Plymouth Rock",
        status: "Pending"
    }
];

function displayInitializedFlocks() {
    const flockTable = document.getElementById('flockTable');
    if (!flockTable) return;

    flockTable.innerHTML = '';

    initializedFlocks.forEach(flock => {
        const farm = farms[flock.farmId];
        const house = farm.houses.find(h => h.id === flock.houseId);

        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${flock.batchNumber}</td>
      <td>${farm.name}</td>
      <td>${house.name}</td>
      <td>${flock.placementDate}</td>
      <td>${flock.birdCount.toLocaleString()}</td>
      <td>${flock.birdType}</td>
      <td>${flock.breed}</td>
      <td><span class="badge ${flock.status === 'Active' ? 'bg-success' : 'bg-secondary'}">${flock.status}</span></td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editFlock('${flock.batchNumber}')">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-success" onclick="harvestFlock('${flock.batchNumber}')" ${flock.status === 'Harvested' || flock.status === 'Pending' ? 'disabled' : ''}>
          <i class="bi bi-truck"></i> Harvest
        </button>
      </td>
    `;
        flockTable.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname.includes('batch-numbers.html')) {
        displayBatches();
        displayInitializedFlocks();
        populateFarmDropdown();
    } else if (window.location.pathname.includes('flock-harvest.html')) {
        populateHarvestBatchDropdown();
    }
});

// Harvests data
let harvests = [
    {
        id: 1,
        batchNumber: "SPF-A1-231001",
        farmId: 1,
        houseId: 1,
        harvestDate: "2023-11-15",
        finalBirdCount: 9800,
        averageWeight: 2.45,
        mortalityRate: 2.0,
        notes: "Standard harvest cycle completed"
    },
    {
        id: 2,
        batchNumber: "GEF-L1-230915",
        farmId: 2,
        houseId: 6,
        harvestDate: "2023-11-10",
        finalBirdCount: 7850,
        averageWeight: 2.32,
        mortalityRate: 1.8,
        notes: "Earlier harvest due to market demand"
    },
    {
        id: 3,
        batchNumber: "VVP-O1-230820",
        farmId: 3,
        houseId: 9,
        harvestDate: "2023-11-05",
        finalBirdCount: 4900,
        averageWeight: 2.28,
        mortalityRate: 2.1,
        notes: "Completed as scheduled"
    }
];

// Function to add new harvest
function addHarvest() {
    document.getElementById('harvestModalLabel').textContent = 'Add Harvest';
    document.getElementById('harvestForm').reset();
    populateHarvestBatchDropdown();
    const modal = new bootstrap.Modal(document.getElementById('harvestModal'));
    modal.show();
}

// Function to edit harvest
function editHarvest(harvestId) {
    const harvest = harvests.find(h => h.id === harvestId);
    if (!harvest) {
        alert('Harvest not found');
        return;
    }

    document.getElementById('harvestModalLabel').textContent = 'Edit Harvest';
    document.getElementById('harvestBatch').value = harvest.batchId;
    document.getElementById('harvestDate').value = harvest.harvestDate;
    document.getElementById('finalBirdCount').value = harvest.finalBirdCount;
    document.getElementById('averageWeight').value = harvest.averageWeight;
    document.getElementById('mortalityRate').value = harvest.mortalityRate;
    //document.getElementById('harvestNotes').value =`harvest.notes || '';

    const modal = new bootstrap.Modal(document.getElementById('harvestModal'));
    modal.show();
}

// Function to save harvest
function saveHarvest() {
    const batchNumber = document.getElementById('harvestBatch').value;
    const harvestDate = document.getElementById('harvestDate').value;
    const finalBirdCount = parseInt(document.getElementById('finalBirdCount').value);
    const averageWeight = parseFloat(document.getElementById('averageWeight').value);
    const mortalityRate = parseFloat(document.getElementById('mortalityRate').value);
    const notes = document.getElementById('harvestNotes').value;

    if (!batchNumber || !harvestDate || !finalBirdCount || !averageWeight || !mortalityRate) {
        alert('Please fill in all required fields');
        return;
    }

    const flock = initializedFlocks.find(f => f.batchNumber === batchNumber);
    if (!flock) {
        alert('Flock not found');
        return;
    }

    // Update flock status
    flock.status = 'Harvested';

    // Add new harvest record
    const newHarvest = {
        id: harvests.length + 1,
        batchNumber: batchNumber,
        farmId: flock.farmId,
        houseId: flock.houseId,
        harvestDate,
        finalBirdCount,
        averageWeight,
        mortalityRate,
        notes
    };

    harvests.push(newHarvest);

    // Update batch status
    const batch = batches.find(b => b.id === parseInt(batchId));
    if (batch) {
        batch.status = 'Harvested';
    }

    // Close modal and refresh display
    const modal = bootstrap.Modal.getInstance(document.getElementById('harvestModal'));
    modal.hide();
    displayHarvests();
    alert('Harvest saved successfully!');
}

// Function to display harvests
function displayHarvests() {
    const harvestTable = document.getElementById('harvestTable');
    if (!harvestTable) return;

    harvestTable.innerHTML = '';

    harvests.forEach(harvest => {
        const farm = farms[harvest.farmId];
        if (!farm) return;

        const house = farm.houses.find(h => h.id === harvest.houseId);
        if (!house) return;

        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${harvest.batchNumber}</td>
      <td>${farm.name}</td>
      <td>${house.name}</td>
      <td>${harvest.harvestDate}</td>
      <td>${harvest.finalBirdCount.toLocaleString()}</td>
      <td>${harvest.averageWeight.toFixed(2)} kg</td>
      <td>${harvest.mortalityRate.toFixed(2)}%</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editHarvest(${harvest.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-success" onclick="harvestFlock(${harvest.id})">
          <i class="bi bi-truck"></i> Harvest
        </button>
      </td>
    `;
        harvestTable.appendChild(row);
    });
}

// Function to populate harvest batch dropdown
function populateHarvestBatchDropdown() {
    const batchSelect = document.getElementById('harvestBatch');
    if (!batchSelect) return;

    // Clear existing options
    batchSelect.innerHTML = '<option value="">Select Batch</option>';

    // Add only active batches
    batches.filter(batch => batch.status === 'Active').forEach(batch => {
        const farm = farms[batch.farmId];
        const house = farm.houses.find(h => h.id === batch.houseId);
        batchSelect.innerHTML += `
      <option value="${batch.id}">
        ${batch.batchNumber} - ${farm.name} - ${house.name}
      </option>`;
    });
}

// Initialize harvests display when page loads
document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname.includes('flock-harvest.html')) {
        displayHarvests();
    }
});

// Function to generate batch number based on farm, house and timestamp
function generateBatchNumber(farmId, houseId) {
    const farm = farms[farmId];
    const house = farm.houses.find(h => h.id === parseInt(houseId));
    const now = new Date();
    const timestamp = now.getFullYear().toString().slice(-2) +
        String(now.getMonth() + 1).padStart(2, '0') +
        String(now.getDate()).padStart(2, '0') +
        String(now.getHours()).padStart(2, '0') +
        String(now.getMinutes()).padStart(2, '0');

    return `${farm.name.slice(0, 3).toUpperCase()}-${house.name.slice(-2)}-${timestamp}`;
}

// Function to initialize new flock
function initializeFlock() {
    const farmId = document.getElementById('flockFarm').value;
    const houseId = document.getElementById('flockHouse').value;
    const batchNumber = document.getElementById('batchNumber').value;
    const placementDate = document.getElementById('placementDate').value;
    const birdCount = parseInt(document.getElementById('birdCount').value);
    const birdType = document.getElementById('birdType').value;
    const breed = document.getElementById('breed').value;

    if (!farmId || !houseId || !placementDate || !birdCount || !birdType || !breed) {
        alert('Please fill in all required fields');
        return;
    }

    const newFlock = {
        batchNumber: batchNumber,
        farmId: parseInt(farmId),
        houseId: parseInt(houseId),
        placementDate: placementDate,
        birdCount: birdCount,
        birdType: birdType,
        breed: breed,
        status: 'Pending'
    };

    initializedFlocks.push(newFlock);

    // Close the modal and reset form
    const modal = bootstrap.Modal.getInstance(document.getElementById('initFlockModal'));
    modal.hide();
    document.getElementById('initFlockForm').reset();

    // Refresh the table
    displayInitializedFlocks();
    alert('Flock initialized successfully!');
}

function editBatch(batchId) {
    const batch = batches.find(b => b.id === batchId);
    if (!batch) {
        alert('Batch not found');
        return;
    }

    let modal = document.getElementById('editBatchModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'editBatchModal';
        modal.className = 'modal fade';
        modal.setAttribute('aria-hidden', 'true');
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Edit Batch: ${batch.batchNumber}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <form id="editBatchForm">
            <div class="mb-3">
              <label class="form-label">Start Date</label>
              <input type="date" class="form-control" id="editStartDate" value="${batch.startDate}" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Bird Count</label>
              <input type="number" class="form-control" id="editBirdCount" value="${batch.birdCount}" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Status</label>
              <select class="form-control" id="editStatus">
                <option value="Active" ${batch.status === 'Active' ? 'selected' : ''}>Active</option>
                <option value="Harvested" ${batch.status === 'Harvested' ? 'selected' : ''}>Harvested</option>
                <option value="Pending" ${batch.status === 'Pending' ? 'selected' : ''}>Pending</option>
              </select>
            </div>
            <input type="hidden" id="editBatchId" value="${batch.id}">
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-primary" onclick="saveBatchChanges()">Save Changes</button>
        </div>
      </div>
    </div>
  `;

    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
}

function saveBatchChanges() {
    const batchId = parseInt(document.getElementById('editBatchId').value);
    const batch = batches.find(b => b.id === batchId);

    if (!batch) {
        alert('Batch not found');
        return;
    }

    batch.startDate = document.getElementById('editStartDate').value;
    batch.birdCount = parseInt(document.getElementById('editBirdCount').value);
    batch.status = document.getElementById('editStatus').value;

    const modal = bootstrap.Modal.getInstance(document.getElementById('editBatchModal'));
    modal.hide();

    displayBatches();
    alert('Batch updated successfully!');
}

// Function to add a new sensor from form submission
document.addEventListener('DOMContentLoaded', function () {
    // Check if we're on the sensors page
    if (window.location.pathname.includes('sensors.html')) {
        const form = document.querySelector('form');
        if (form) {
            form.addEventListener('submit', function (event) {
                event.preventDefault();

                // Get form values
                const name = document.getElementById('sensorName').value;
                const type = document.getElementById('sensorType').value;
                const inputUnit = document.getElementById('inputUnit').value;
                const displayUnit = document.getElementById('displayUnit').value;
                const supplier = document.getElementById('supplier').value;
                const comments = document.getElementById('comments').value;

                // Create new sensor object
                const newSensor = {
                    id: generateSensorId(),
                    name: name,
                    type: type,
                    inputUnit: inputUnit,
                    displayUnit: displayUnit,
                    supplier: supplier,
                    comments: comments,
                    createdAt: new Date().toISOString()
                };

                // Add to sensors array
                sensors.push(newSensor);

                // Update the sensors list
                displaySensors();

                // Reset the form
                form.reset();

                // Hide image fields
                const analogImages = document.querySelectorAll('.analog-image');
                const digitalImages = document.querySelectorAll('.digital-image');
                analogImages.forEach(el => el.style.display = 'none');
                digitalImages.forEach(el => el.style.display = 'none');

                alert('Sensor added successfully!');
            });
        }
    }
});

// Function to display all sensors
function displaySensors() {
    const sensorList = document.getElementById('sensorList');
    if (!sensorList) return;

    sensorList.innerHTML = '';

    if (sensors.length === 0) {
        sensorList.innerHTML = `
      <div class="col-12">
        <div class="alert alert-info">
          No sensors added yet. Use the 'Add New Sensor' button to add sensors.
        </div>
      </div>
    `;
        return;
    }

    sensors.forEach(sensor => {
        const sensorCard = document.createElement('div');
        sensorCard.className = 'col-md-4 mb-4';
        sensorCard.innerHTML = `
      <div class="card h-100">
        <div class="card-header bg-light">
          <h5 class="card-title mb-0">${sensor.name}</h5>
        </div>
        <div class="card-body">
          <h6 class="card-subtitle mb-2 text-muted">Type: ${sensor.type}</h6>
          <ul class="list-group list-group-flush mb-3">
            <li class="list-group-item">Input Unit: ${sensor.inputUnit}</li>
            <li class="list-group-item">Display Unit: ${sensor.displayUnit}</li>
            <li class="list-group-item">Supplier: ${sensor.supplier}</li>
            <li class="list-group-item">Comments: ${sensor.comments || 'None'}</li>
          </ul>
          <button class="btn btn-warning" onclick="editSensor(${sensor.id})">Edit Sensor</button>
        </div>
      </div>
    `;
        sensorList.appendChild(sensorCard);
    });
}

function harvestFlock(batchNumber) {
    const flock = initializedFlocks.find(f => f.batchNumber === batchNumber);
    if (!flock) {
        alert('Flock not found');
        return;
    }

    // Update flock status to Harvested
    flock.status = 'Harvested';

    // Get harvest modal elements
    const harvestModal = document.getElementById('harvestModal');
    const harvestBatchInput = document.getElementById('harvestBatch');
    const harvestDateInput = document.getElementById('harvestDate');
    const finalBirdCountInput = document.getElementById('finalBirdCount');
    const averageWeightInput = document.getElementById('averageWeight');
    const mortalityRateInput = document.getElementById('mortalityRate');
    const harvestNotesInput = document.getElementById('harvestNotes');

    // Set values in harvest modal
    if (harvestBatchInput) harvestBatchInput.value = flock.batchNumber;
    if (harvestDateInput) harvestDateInput.value = new Date().toISOString().split('T')[0];
    if (finalBirdCountInput) finalBirdCountInput.value = flock.birdCount;
    if (averageWeightInput) averageWeightInput.value = '';
    if (mortalityRateInput) mortalityRateInput.value = '';
    if (harvestNotesInput) harvestNotesInput.value = '';

    // Show the modal
    if (harvestModal) {
        const modal = new bootstrap.Modal(harvestModal);
        modal.show();
    }

    // Refresh the flock table
    displayInitializedFlocks();
}

// Function to edit a sensor
function editSensor(sensorId) {
    // Find the sensor
    const sensor = sensors.find(s => s.id === sensorId);

    if (!sensor) {
        alert('Sensor not found');
        return;
    }

    // Set form title
    document.getElementById('formTitle').textContent = `Edit Sensor: ${sensor.name}`;

    // Fill form with sensor data
    document.getElementById('sensorName').value = sensor.name;
    document.getElementById('sensorType').value = sensor.type;
    document.getElementById('inputUnit').value = sensor.inputUnit;
    document.getElementById('displayUnit').value = sensor.displayUnit;
    document.getElementById('supplier').value = sensor.supplier;
    document.getElementById('comments').value = sensor.comments || '';
    document.getElementById('sensorId').value = sensor.id;

    // Update image fields visibility
    updateImageFields();

    // Show the form
    document.getElementById('sensorFormContainer').style.display = 'block';
    window.scrollTo({ top: document.getElementById('sensorFormContainer').offsetTop, behavior: 'smooth' });
}

// Note: The saveSensor function is replaced by saveSensorFromForm in the sensors.html page

// Function to add a new device
function addController() {
    // Create modal
    let modal = document.getElementById('controllerModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'deviceModal';
        modal.className = 'modal fade';
        modal.tabIndex = '-1';
        modal.setAttribute('aria-labelledby', 'deviceModalLabel');
        modal.setAttribute('aria-hidden', 'true');

        document.body.appendChild(modal);
    }

    // Prepare farm options for dropdown
    let farmOptions = '';
    for (const farmId in farms) {
        farmOptions += `<option value="${farmId}">${farms[farmId].name}</option>`;
    }

    // Set modal content for adding new device
    modal.innerHTML = `
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="deviceModalLabel">Add New Device</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <form id="deviceForm">
            <div class="mb-3">
              <label for="controllerName" class="form-label">Name</label>
              <input type="text" class="form-control" id="controllerName" required>
            </div>
            <div class="mb-3">
              <label for="deviceBrand" class="form-label">Brand Name</label>
              <input type="text" class="form-control" id="deviceBrand" required>
            </div>
            <div class="mb-3">
              <label for="deviceModel" class="form-label">Model Name</label>
              <input type="text" class="form-control" id="deviceModel" required>
            </div>
            <div class="mb-3">
              <label for="deviceFarm" class="form-label">Farm</label>
              <select class="form-select" id="deviceFarm" onchange="updateHouseOptions()" required>
                <option value="">Select Farm</option>
                ${farmOptions}
              </select>
            </div>
            <div class="mb-3">
              <label for="deviceHouse" class="form-label">House</label>
              <select class="form-select" id="deviceHouse" required>
                <option value="">Select Farm First</option>
              </select>
            </div>
            <div class="mb-3">
              <label for="deviceInterval" class="form-label">Reporting Interval (minutes)</label>
              <input type="number" class="form-control" id="deviceInterval" min="1" value="5" required>
            </div>
            <div class="mb-3 form-check">
              <input type="checkbox" class="form-check-input" id="deviceActive" checked>
              <label class="form-check-label" for="deviceActive">Active</label>
            </div>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="deviceLongitude" class="form-label">Longitude</label>
                <input type="number" class="form-control" id="deviceLongitude" step="0.000001" required>
              </div>
              <div class="col-md-6 mb-3">
                <label for="deviceLatitude" class="form-label">Latitude</label>
                <input type="number" class="form-control" id="deviceLatitude" step="0.000001" required>
              </div>
            </div>
            <input type="hidden" id="controllerId" value="">
            <input type="hidden" id="isEditMode" value="false">
          </form>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-primary" onclick="saveController()">Save Device</button>
        </div>
      </div>
    </div>
  `;

    // Show the modal
    const modalInstance = new bootstrap.Modal(modal);
    modalInstance.show();
}

// Function to populate farm dropdown
function populateFarmDropdown() {
    const farmSelect = document.getElementById('flockFarm');
    if (!farmSelect) return;

    // Clear existing options
    farmSelect.innerHTML = '<option value="">Select Farm</option>';

    // Add farm options
    for (const farmId in farms) {
        const farm = farms[farmId];
        farmSelect.innerHTML += `<option value="${farmId}">${farm.name}</option>`;
    }
}

// Function to update house options based on selected farm
function updateHouseOptions() {
    const farmSelect = document.querySelector('#deviceFarm, #flockFarm');
    const houseSelect = document.querySelector('#deviceHouse, #flockHouse');

    if (!farmSelect || !houseSelect) return;

    const farmId = farmSelect.value;

    // Clear previous options
    houseSelect.innerHTML = '<option value="">Select House</option>';

    if (farmId && farms[farmId]) {
        // Add house options for this farm
        farms[farmId].houses.forEach(house => {
            houseSelect.innerHTML += `<option value="${house.id}">${house.name}</option>`;
        });
    }
}

function updateHouseOptionsAndBatchNumber() {
    updateHouseOptions();
    updateBatchNumber();
}

function updateBatchNumber() {
    const farmSelect = document.getElementById('flockFarm');
    const houseSelect = document.getElementById('flockHouse');
    const batchNumberInput = document.getElementById('batchNumber');

    if (!farmSelect || !houseSelect || !batchNumberInput) return;

    const farmId = farmSelect.value;
    const houseId = houseSelect.value;

    if (farmId && houseId && farms[farmId]) {
        const farm = farms[farmId];
        const house = farm.houses.find(h => h.id === parseInt(houseId));

        if (house) {
            const date = new Date();
            const dateStr = date.getFullYear().toString().slice(-2) +
                String(date.getMonth() + 1).padStart(2, '0') +
                String(date.getDate()).padStart(2, '0');

            batchNumberInput.value = `${farm.shortForm}-${house.name.match(/[A-Z]\d+/i)?.[0] || ''}-${dateStr}`;
        }
    } else {
        batchNumberInput.value = '';
    }
}

// Function to edit an existing device
function editController(controllerId) {
    // Find the controller
    const device = controllers.find(d => d.id === controllerId);

    if (!device) {
        alert('Device not found');
        return;
    }

    // Create modal (reuse the same modal structure as addDevice)
    addController();

    // Prepare farm options for dropdown
    let farmOptions = '';
    for (const farmId in farms) {
        const selected = parseInt(farmId) === device.farmId ? 'selected' : '';
        farmOptions += `<option value="${farmId}" ${selected}>${farms[farmId].name}</option>`;
    }

    // Get the modal and update title
    const modal = document.getElementById('deviceModal');

    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'deviceModal';
        modal.className = 'modal fade';
        modal.setAttribute('aria-hidden', 'true');
        document.body.appendChild(modal);
    }

    modal.querySelector('.modal-title').textContent = `Edit Controller: ${device.name}`;

    // Fill form with device data
    document.getElementById('controllerName').value = device.name;
    document.getElementById('deviceBrand').value = device.brand;
    document.getElementById('deviceModel').value = device.model;
    document.getElementById('deviceFarm').innerHTML = `<option value="">Select Farm</option>${farmOptions}`;
    document.getElementById('deviceInterval').value = device.reportingInterval;
    document.getElementById('deviceActive').checked = device.active;
    document.getElementById('deviceLongitude').value = device.longitude;
    document.getElementById('deviceLatitude').value = device.latitude;
    document.getElementById('controllerId').value = device.id;
    document.getElementById('isEditMode').value = "true";

    // Update house options based on farm
    updateHouseOptions();

    // Set the correct house
    setTimeout(() => {
        const houseSelect = document.getElementById('deviceHouse');
        for (let i = 0; i < houseSelect.options.length; i++) {
            if (parseInt(houseSelect.options[i].value) === device.houseId) {
                houseSelect.selectedIndex = i;
                break;
            }
        }
    }, 100);
}

// Function to save device changes
function saveController() {
    // Get form values
    const isEditMode = document.getElementById('isEditMode').value === "true";
    const controllerId = document.getElementById('controllerId').value;
    const name = document.getElementById('controllerName').value;
    const brand = document.getElementById('deviceBrand').value;
    const model = document.getElementById('deviceModel').value;
    const farmId = parseInt(document.getElementById('deviceFarm').value);
    const houseId = parseInt(document.getElementById('deviceHouse').value);
    const reportingInterval = parseInt(document.getElementById('deviceInterval').value);
    const active = document.getElementById('deviceActive').checked;
    const longitude = parseFloat(document.getElementById('deviceLongitude').value);
    const latitude = parseFloat(document.getElementById('deviceLatitude').value);

    // Validate form
    if (!name || !brand || !model || isNaN(farmId) || isNaN(houseId) ||
        isNaN(reportingInterval) || isNaN(longitude) || isNaN(latitude)) {
        alert('Please fill in all required fields');
        return;
    }

    if (isEditMode) {
        // Update existing device
        const deviceIndex = controllers.findIndex(d => d.id === parseInt(controllerId));
        if (deviceIndex !== -1) {
            controllers[deviceIndex] = {
                id: parseInt(controllerId),
                name,
                brand,
                model,
                farmId,
                houseId,
                reportingInterval,
                active,
                longitude,
                latitude
            };
        }
    } else {
        // Add new device
        const newDevice = {
            id: generatecontrollerId(),
            name,
            brand,
            model,
            farmId,
            houseId,
            reportingInterval,
            active,
            longitude,
            latitude
        };

        controllers.push(newDevice);
    }

    // Close the modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('deviceModal'));
    modal.hide();

    // Update page content if we're on the Controllers page
    if (window.location.pathname.includes('controllers.html')) {
        displayControllers();
    }

    alert(`Device ${isEditMode ? 'updated' : 'added'} successfully!`);
}

// Function to populate batch number dropdown in flock init
function populateInitBatchDropdown() {
    const batchSelect = document.getElementById('batchNumber');
    if (!batchSelect) return;

    batchSelect.innerHTML = '<option value="">Select Batch Number</option>';

    batches.filter(batch => batch.status === 'Pending').forEach(batch => {
        const farm = farms[batch.farmId];
        batchSelect.innerHTML += `
      <option value="${batch.id}">${batch.batchNumber} - ${farm.name}</option>`;
    });
}

// Function to update farm and house based on selected batch
function updateFarmAndHouse() {
    const batchSelect = document.getElementById('batchNumber');
    const farmSelect = document.getElementById('flockFarm');
    const houseSelect = document.getElementById('flockHouse');

    if (!batchSelect || !farmSelect || !houseSelect) return;

    const selectedBatch = batches.find(b => b.id === parseInt(batchSelect.value));
    if (selectedBatch) {
        farmSelect.value = selectedBatch.farmId;
        updateHouseOptions();
        if (selectedBatch.houseId) {
            houseSelect.value = selectedBatch.houseId;
        }
    }
}

// Function to edit flock
function editFlock(batchNumber) {
    const flock = initializedFlocks.find(f => f.batchNumber === batchNumber);
    if (!flock) {
        alert('Flock not found');
        return;
    }

    document.getElementById('editBatchNumber').value = flock.batchNumber;
    document.getElementById('editPlacementDate').value = flock.placementDate;
    document.getElementById('editBirdCount').value = flock.birdCount;
    document.getElementById('editBirdType').value = flock.birdType;
    document.getElementById('editBreed').value = flock.breed;
    document.getElementById('editStatus').value = flock.status;

    const modal = new bootstrap.Modal(document.getElementById('editFlockModal'));
    modal.show();
}

// Function to save flock changes
function saveFlockChanges() {
    const batchNumber = document.getElementById('editBatchNumber').value;
    const flock = initializedFlocks.find(f => f.batchNumber === batchNumber);

    if (!flock) {
        alert('Flock not found');
        return;
    }

    flock.placementDate = document.getElementById('editPlacementDate').value;
    flock.birdCount = parseInt(document.getElementById('editBirdCount').value);
    flock.birdType = document.getElementById('editBirdType').value;
    flock.breed = document.getElementById('editBreed').value;
    flock.status = document.getElementById('editStatus').value;

    const modal = bootstrap.Modal.getInstance(document.getElementById('editFlockModal'));
    modal.hide();

    displayInitializedFlocks();
    alert('Flock updated successfully!');
}

window.onload = function () {
    if (window.location.pathname.includes('flock-init.html')) {
        populateInitBatchDropdown();
        populateFarmDropdown();
        displayInitializedFlocks();
    }
};

// Roles data
let roles = [
    {
        id: 1,
        name: "Administrator",
        description: "Full system access",
        permissions: {
            dashboard: true,
            farms: true,
            flockManagement: true,
            controllers: true,
            sensors: true,
            uom: true,
            roles: true
        }
    },
    {
        id: 2,
        name: "Farm Manager",
        description: "Access to farm and flock management",
        permissions: {
            dashboard: true,
            farms: true,
            flockManagement: true,
            controllers: false,
            sensors: false,
            uom: false,
            roles: false
        }
    }
];

// Function to display roles
function displayRoles() {
    const rolesTable = document.getElementById('rolesTable');
    if (!rolesTable) return;

    rolesTable.innerHTML = '';

    roles.forEach(role => {
        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${role.name}</td>
      <td>${role.description || ''}</td>
      <td>
        ${Object.entries(role.permissions)
                .filter(([key, value]) => value)
                .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1))
                .join(', ')}
      </td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editRole(${role.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteRole(${role.id})">
          <i class="bi bi-trash"></i> Delete
        </button>
      </td>
    `;
        rolesTable.appendChild(row);
    });
}

// Function to add new role
function addRole() {
    document.getElementById('roleModalLabel').textContent = 'Add Role';
    document.getElementById('roleForm').reset();
    document.getElementById('roleId').value = '';

    const modal = new bootstrap.Modal(document.getElementById('roleModal'));
    modal.show();
}

// Function to edit role
function editRole(roleId) {
    const role = roles.find(r => r.id === roleId);
    if (!role) {
        alert('Role not found');
        return;
    }

    document.getElementById('roleModalLabel').textContent = 'Edit Role';
    document.getElementById('roleName').value = role.name;
    document.getElementById('roleDescription').value = role.description || '';
    document.getElementById('roleId').value = role.id;

    // Set permissions checkboxes
    Object.entries(role.permissions).forEach(([key, value]) => {
        const checkbox = document.getElementById(`access${key.charAt(0).toUpperCase() + key.slice(1)}`);
        if (checkbox) checkbox.checked = value;
    });

    const modal = new bootstrap.Modal(document.getElementById('roleModal'));
    modal.show();
}

// Function to save role
function saveRole() {
    const roleId = document.getElementById('roleId').value;
    const name = document.getElementById('roleName').value;
    const description = document.getElementById('roleDescription').value;

    const permissions = {
        dashboard: document.getElementById('accessDashboard').checked,
        farms: document.getElementById('accessFarms').checked,
        flockManagement: document.getElementById('accessFlockManagement').checked,
        controllers: document.getElementById('accessControllers').checked,
        sensors: document.getElementById('accessSensors').checked,
        uom: document.getElementById('accessUOM').checked,
        roles: document.getElementById('accessRoles').checked
    };

    if (!name) {
        alert('Please enter a role name');
        return;
    }

    if (roleId) {
        // Update existing role
        const role = roles.find(r => r.id === parseInt(roleId));
        if (role) {
            role.name = name;
            role.description = description;
            role.permissions = permissions;
        }
    } else {
        // Add new role
        const newId = Math.max(0, ...roles.map(r => r.id)) + 1;
        roles.push({
            id: newId,
            name,
            description,
            permissions
        });
    }

    // Close modal and refresh display
    const modal = bootstrap.Modal.getInstance(document.getElementById('roleModal'));
    modal.hide();
    displayRoles();
    alert(`Role ${roleId ? 'updated' : 'added'} successfully!`);
}

// Function to delete role
function deleteRole(roleId) {
    if (!confirm('Are you sure you want to delete this role?')) {
        return;
    }

    const index = roles.findIndex(r => r.id === roleId);
    if (index !== -1) {
        roles.splice(index, 1);
        displayRoles();
        alert('Role deleted successfully!');
    }
}

// Authentication functions
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Find user
    const user = users.find(u => u.username === username);
    if (user) {
        // In real app, do proper password hashing/checking
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials');
    }
}

function checkAuth() {
    //const currentUser = "Admin";// JSON.parse(localStorage.getItem('currentUser'));
    const currentUser = users.find(u => u.username === "admin");
    if (!currentUser && !window.location.pathname.includes('login.html')) {
        window.location.href = 'login.html';
        return;
    }

    if (currentUser) {
        const userMenuContainer = document.getElementById('userMenuContainer');
        const userAvatar = document.getElementById('userAvatar');
        const userName = document.getElementById('userName');

        if (userMenuContainer && userAvatar && userName) {
            userMenuContainer.style.display = 'block';
            userAvatar.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(currentUser.username);
            userName.textContent = currentUser.fullname;
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Add authentication check on page load
document.addEventListener('DOMContentLoaded', function () {
    checkAuth();
    // ... rest of the existing DOMContentLoaded handlers
});

// Users data
let users = [
    {
        id: 1,
        username: "admin",
        fullname: "Admin",
        email: "admin@example.com",
        roleId: 1,
        status: "active",
        lastLogin: "2023-11-15 09:30:00"
    },
    {
        id: 2,
        username: "farm_manager",
        fullname: "Farm Manager",
        email: "manager@example.com",
        roleId: 2,
        status: "active",
        lastLogin: "2023-11-14 16:45:00"
    },
    {
        id: 3,
        username: "john_doe",
        fullname: "John Doe",
        email: "john@example.com",
        roleId: 2,
        status: "inactive",
        lastLogin: "2023-11-10 11:20:00"
    }
];

// Function to display users
function displayUsers() {
    const usersTable = document.getElementById('usersTable');
    if (!usersTable) return;

    usersTable.innerHTML = '';

    users.forEach(user => {
        const role = roles.find(r => r.id === user.roleId);
        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${user.username}</td>
      <td>${user.email}</td>
      <td>${role ? role.name : 'Unknown'}</td>
      <td><span class="badge ${user.status === 'active' ? 'bg-success' : 'bg-secondary'}">${user.status}</span></td>
      <td>${user.lastLogin}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editUser(${user.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
          <i class="bi bi-trash"></i> Delete
        </button>
      </td>
    `;
        usersTable.appendChild(row);
    });
}

// Function to add new user
function addUser() {
    document.getElementById('userModalLabel').textContent = 'Add User';
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    populateRoleSelect();

    const modal = new bootstrap.Modal(document.getElementById('userModal'));
    modal.show();
}

// Function to populate role select
function populateRoleSelect() {
    const roleSelect = document.getElementById('role');
    if (!roleSelect) return;

    roleSelect.innerHTML = '<option value="">Select Role</option>';
    roles.forEach(role => {
        roleSelect.innerHTML += `<option value="${role.id}">${role.name}</option>`;
    });
}

// Function to edit user
function editUser(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
        alert('User not found');
        return;
    }

    document.getElementById('userModalLabel').textContent = 'Edit User';
    document.getElementById('username').value = user.username;
    document.getElementById('email').value = user.email;
    document.getElementById('status').value = user.status;
    document.getElementById('userId').value = user.id;

    populateRoleSelect();
    document.getElementById('role').value = user.roleId;

    const modal = new bootstrap.Modal(document.getElementById('userModal'));
    modal.show();
}

// Function to save user
function saveUser() {
    const userId = document.getElementById('userId').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const roleId = parseInt(document.getElementById('role').value);
    const status = document.getElementById('status').value;

    if (!username || !email || !roleId) {
        alert('Please fill in all required fields');
        return;
    }

    if (userId) {
        // Update existing user
        const user = users.find(u => u.id === parseInt(userId));
        if (user) {
            user.username = username;
            user.email = email;
            user.roleId = roleId;
            user.status = status;
        }
    } else {
        // Add new user
        const newId = Math.max(0, ...users.map(u => u.id)) + 1;
        users.push({
            id: newId,
            username,
            email,
            roleId,
            status,
            lastLogin: 'Never'
        });
    }

    // Close modal and refresh display
    const modal = bootstrap.Modal.getInstance(document.getElementById('userModal'));
    modal.hide();
    displayUsers();
    alert(`User ${userId ? 'updated' : 'added'} successfully!`);
}

// Function to delete user
function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }

    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
        users.splice(index, 1);
        displayUsers();
        alert('User deleted successfully!');
    }
}

// Mortality tracking data
let mortalityRecords = [];

// Function to populate flock select
function populateFlockSelect() {
    const flockSelect = document.getElementById('flockSelect');
    if (!flockSelect) return;

    flockSelect.innerHTML = '<option value="">Select a Flock</option>';
    initializedFlocks.forEach(flock => {
        if (flock.status === 'Active') {
            flockSelect.innerHTML += `<option value="${flock.batchNumber}">${flock.batchNumber} - Birds: ${flock.birdCount}</option>`;
        }
    });
}

// Function to load mortality data
function loadMortalityData() {
    const flockNumber = document.getElementById('flockSelect').value;
    const records = mortalityRecords.filter(record => record.flockNumber === flockNumber);
    displayMortalityRecords(records);
}

// Function to display mortality records
function displayMortalityRecords(records) {
    const tbody = document.getElementById('mortalityTable');
    if (!tbody) return;

    tbody.innerHTML = '';

    records.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
      <td>${record.date}</td>
      <td>${record.deathCount}</td>
      <td>${record.cause}</td>
      <td>${record.comments || ''}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1" onclick="editMortality(${record.id})">
          <i class="bi bi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteMortality(${record.id})">
          <i class="bi bi-trash"></i> Delete
        </button>
      </td>
    `;
        tbody.appendChild(row);
    });
}

// Function to add new mortality record
function addMortality() {
    const flockNumber = document.getElementById('flockSelect').value;
    if (!flockNumber) {
        alert('Please select a flock first');
        return;
    }

    document.getElementById('mortalityModalLabel').textContent = 'Record Mortality';
    document.getElementById('mortalityForm').reset();
    document.getElementById('mortalityDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('mortalityId').value = '';

    const modal = new bootstrap.Modal(document.getElementById('mortalityModal'));
    modal.show();
}

// Function to edit mortality record
function editMortality(recordId) {
    const record = mortalityRecords.find(r => r.id === recordId);
    if (!record) {
        alert('Record not found');
        return;
    }

    document.getElementById('mortalityModalLabel').textContent = 'Edit Mortality Record';
    document.getElementById('mortalityDate').value = record.date;
    document.getElementById('deathCount').value = record.deathCount;
    document.getElementById('cause').value = record.cause;
    document.getElementById('comments').value = record.comments || '';
    document.getElementById('mortalityId').value = record.id;

    const modal = new bootstrap.Modal(document.getElementById('mortalityModal'));
    modal.show();
}

// Function to save mortality record
function saveMortality() {
    const recordId = document.getElementById('mortalityId').value;
    const flockNumber = document.getElementById('flockSelect').value;
    const date = document.getElementById('mortalityDate').value;
    const deathCount = parseInt(document.getElementById('deathCount').value);
    const cause = document.getElementById('cause').value;
    const comments = document.getElementById('comments').value;

    if (!date || !deathCount || !cause) {
        alert('Please fill in all required fields');
        return;
    }

    if (recordId) {
        // Update existing record
        const record = mortalityRecords.find(r => r.id === parseInt(recordId));
        if (record) {
            record.date = date;
            record.deathCount = deathCount;
            record.cause = cause;
            record.comments = comments;
        }
    } else {
        // Add new record
        const newId = mortalityRecords.length > 0 ?
            Math.max(...mortalityRecords.map(r => r.id)) + 1 : 1;
        mortalityRecords.push({
            id: newId,
            flockNumber,
            date,
            deathCount,
            cause,
            comments
        });
    }

    // Close modal and refresh display
    const modal = bootstrap.Modal.getInstance(document.getElementById('mortalityModal'));
    modal.hide();
    loadMortalityData();
    alert(`Mortality record ${recordId ? 'updated' : 'added'} successfully!`);
}

// Function to delete mortality record
function deleteMortality(recordId) {
    if (!confirm('Are you sure you want to delete this record?')) {
        return;
    }

    const index = mortalityRecords.findIndex(r => r.id === recordId);
    if (index !== -1) {
        mortalityRecords.splice(index, 1);
        loadMortalityData();
        alert('Record deleted successfully!');
    }
}

// Initialize mortality page when loaded
document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname.includes('mortality.html')) {
        populateFlockSelect();
    }
});

// Initialize displays when page loads
document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname.includes('users.html')) {
        displayUsers();
    } else if (window.location.pathname.includes('roles.html')) {
        displayRoles();
    }
});

function showLoading(element, message = 'Loading...') {
    element.innerHTML = `
    <div class="text-center py-4">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-2">${message}</p>
    </div>
  `;
}

// Loader functions
function showPageLoader(message = 'Loading...') {
    const loader = document.createElement('div');
    loader.className = 'overlay-loader';
    loader.innerHTML = `
    <div class="loader-content">
      <div class="spinner-border text-primary loader-spinner" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <div>${message}</div>
    </div>
  `;
    document.body.appendChild(loader);
}

function hidePageLoader() {
    const loader = document.querySelector('.overlay-loader');
    if (loader) {
        loader.style.display = "none";
        loader.remove();
    }
}